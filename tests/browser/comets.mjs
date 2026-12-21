import { returningContext } from "./returning-visitor.mjs";
import assert from "node:assert/strict";

const selector = ".golden-comet-background";
const legacyKey = "kaushik:comet-motion";
const miniMeKey = "kaushik:minime-motion";
const trigger = page => page.getByRole("switch", { name: "Dark mode" });
const motion = (page, name) => page.getByRole("button", { name, exact: true });

export async function observeComets(context) {
  await context.addInitScript(() => {
    const state = window.qaComets = { frames: 0, contexts: 0 };
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      if (kind === "2d" && this.classList.contains("golden-comet-background")) state.contexts++;
      return get.call(this, kind, ...args);
    };
    const clear = CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      if (this.canvas.classList.contains("golden-comet-background")) state.frames++;
      return clear.apply(this, args);
    };
  });
}

async function watchProgress(page) {
  const first = await page.evaluate(() => window.qaComets.frames);
  await page.waitForFunction(value => window.qaComets.frames >= value + 4, first);
}

async function theme(page, label) {
  const dark = label === "Dark";
  if ((await trigger(page).getAttribute("aria-checked") === "true") !== dark) await trigger(page).click();
  await page.locator(`html[data-theme="${label.toLowerCase()}"]`).waitFor();
}

async function expectStopped(page) {
  const frames = await page.evaluate(() => window.qaComets.frames);
  await page.waitForTimeout(220);
  assert.equal(await page.evaluate(() => window.qaComets.frames), frames);
}

async function composedPixels(page, position, region = null) {
  const canvas = page.locator(selector);
  const samples = [];
  for (let attempt = 0; attempt < 8; attempt++) {
    await page.evaluate(top => window.scrollTo({ top, behavior: "instant" }), position);
    await watchProgress(page);
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    try {
      const buffer = await canvas.evaluate(node => node.toDataURL());
      const painted = await page.screenshot({ scale: "css" });
      await canvas.evaluate(node => { node.style.opacity = "0"; });
      const hidden = await page.screenshot({ scale: "css" });
      const measurement = await page.evaluate(async ({ shown, hidden, buffer, region }) => {
        const [first, second, compositor] = await Promise.all([shown, hidden, buffer].map(async source => {
          const image = new Image();
          image.src = source;
          await image.decode();
          return image;
        }));
        const surface = document.createElement("canvas");
        surface.width = first.width;
        surface.height = first.height;
        const context = surface.getContext("2d", { willReadFrequently: true });
        const rect = region ? document.querySelector(region).getBoundingClientRect() : { top: 80, bottom: first.height };
        const top = Math.max(0, Math.ceil(rect.top));
        const height = Math.min(first.height, Math.floor(rect.bottom)) - top;
        if (height < 1) return { changes: 0, top, height, y: scrollY };
        const samples = [first, second, compositor].map(image => {
          context.clearRect(0, 0, surface.width, surface.height);
          context.drawImage(image, 0, 0, surface.width, surface.height);
          return context.getImageData(0, top, surface.width, height).data;
        });
        let differences = 0;
        for (let i = 0; i < samples[0].length; i += 4) {
          if (samples[2][i + 3] > 0 && [0, 1, 2].some(channel => Math.abs(samples[0][i + channel] - samples[1][i + channel]) >= 3)) differences++;
        }
        return { changes: differences, top, height, y: scrollY };
      }, {
        shown: "data:image/png;base64," + painted.toString("base64"),
        hidden: "data:image/png;base64," + hidden.toString("base64"), buffer, region,
      });
      if (measurement.changes >= 50) return measurement.changes;
      samples.push(measurement);
    } finally {
      await canvas.evaluate(node => { node.style.removeProperty("opacity"); });
      await page.evaluate(() => {
        Reflect.deleteProperty(document, "hidden");
        document.dispatchEvent(new Event("visibilitychange"));
      });
    }
  }
  assert.fail(`Animated pixels were obscured in ${region ?? "viewport"}: ${JSON.stringify(samples)}`);
}

export async function checkCometBehavior(browser, root, pages) {
  const context = await returningContext(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  try {
    await observeComets(context);
    await context.addInitScript(() => {
      if (!localStorage.getItem("kaushik:appearance")) localStorage.setItem("kaushik:appearance", "light");
    });
    const page = await context.newPage();
    await page.goto(root.href);
    await watchProgress(page);
    const canvas = page.locator(selector);
    assert.equal(await canvas.count(), 1);
    assert.equal(await page.locator(".skills-category").first().evaluate(el => getComputedStyle(el).opacity), "1");
    const state = await canvas.evaluate(el => {
      window.qaCometCanvas = el;
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return [el.getAttribute("aria-hidden"), el.tabIndex, style.pointerEvents, style.position,
        box.x, box.y, box.width, box.height, getComputedStyle(document.body).backgroundColor];
    });
    assert.deepEqual(state, ["true", -1, "none", "fixed", 0, 0, 1440, 900, "rgb(255, 255, 255)"]);

    // Freeze the buffer across a real Appearance action. This simulates a hidden tab deterministically.
    const before = await canvas.evaluate(el => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
      return el.toDataURL();
    });
    await expectStopped(page);
    await theme(page, "Dark");
    assert.equal(await canvas.evaluate(el => el.toDataURL()), before);
    assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), "rgb(0, 0, 0)");
    await page.evaluate(() => {
      Reflect.deleteProperty(document, "hidden");
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await watchProgress(page);
    await theme(page, "Light");
    await watchProgress(page);
    const middle = await page.evaluate(() => (document.documentElement.scrollHeight - innerHeight) / 2);
    const contact = await page.locator("#contact").evaluate(node => scrollY + node.getBoundingClientRect().top - 100);
    const topPixels = await composedPixels(page, 0);
    const middlePixels = await composedPixels(page, middle);
    const lightPixels = await composedPixels(page, contact, "#contact");
    await theme(page, "Dark");
    const darkPixels = await composedPixels(page, 1e7, ".site-footer");
    await motion(page, "Pause comet animation").press("Enter");
    await motion(page, "Play comet animation").and(page.locator(":focus")).waitFor();
    await expectStopped(page);
    assert.equal(await canvas.evaluate(node => getComputedStyle(node).visibility), "hidden");
    assert.equal(await page.evaluate(key => localStorage.getItem(key), miniMeKey), null);
    await page.reload();
    await motion(page, "Play comet animation").waitFor();
    assert.equal(await canvas.evaluate(node => node.hasAttribute("data-running")), false);
    await motion(page, "Play comet animation").press("Enter");
    await watchProgress(page);
    await canvas.evaluate(node => { window.qaCometCanvas = node; });
    await theme(page, "Light");
    console.log(`Comet pixels composed on desktop: top ${topPixels}, middle ${middlePixels}, Light contact ${lightPixels}, Dark footer ${darkPixels}.`);
    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Technical Writing", exact: true }).click();
    await page.getByRole("heading", { name: "Technical Writing and Reflections", level: 1 }).waitFor();
    await page.goBack();
    await page.getByRole("heading", { name: "Kaushik Yellanki", level: 1 }).waitFor();
    await watchProgress(page);
    assert.equal(await canvas.evaluate(el => el === window.qaCometCanvas), true);
    // toDataURL uses the same context internally. Only the engine requests getContext.
    assert.equal(await page.evaluate(() => window.qaComets.contexts), 1);

    await trigger(page).focus();
    await page.keyboard.press("Tab");
    const pause = motion(page, "Pause MiniMe mouse tracking");
    await pause.and(page.locator(":focus")).waitFor();
    assert.equal(await pause.evaluate(el => el === document.activeElement), true);
    assert.equal(await pause.getAttribute("title"), "Pause MiniMe mouse tracking");
    await page.evaluate(key => localStorage.setItem(key, "paused"), legacyKey);
    await page.keyboard.press("Enter");
    const resume = motion(page, "Resume MiniMe mouse tracking");
    await resume.and(page.locator(":focus")).waitFor();
    assert.equal(await resume.getAttribute("title"), "Resume MiniMe mouse tracking");
    const pausedImage = await canvas.evaluate(el => el.toDataURL());
    await watchProgress(page);
    assert.notEqual(await canvas.evaluate(el => el.toDataURL()), pausedImage);
    await theme(page, "Dark");
    await watchProgress(page);
    await resume.click();
    await pause.waitFor();
    await watchProgress(page);
    assert.equal(await canvas.evaluate(el => el === window.qaCometCanvas), true);
    assert.equal(await page.evaluate(() => window.qaComets.contexts), 1);
    assert.deepEqual(await page.evaluate(keys => keys.map(key => localStorage.getItem(key)),
      [legacyKey, miniMeKey, "kaushik:appearance"]), ["paused", null, "dark"]);
    await page.reload();
    await watchProgress(page);
    await pause.waitFor();
    assert.equal(await page.evaluate(key => localStorage.getItem(key), legacyKey), "paused");

    // A reduced-motion change in the background must also hide the last drawn frame.
    const retained = await canvas.evaluate(el => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
      return el.toDataURL();
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await motion(page, "MiniMe mouse tracking unavailable with reduced motion").waitFor();
    assert.equal(await motion(page, "MiniMe mouse tracking unavailable with reduced motion").isDisabled(), true);
    assert.equal(await canvas.evaluate(el => el.toDataURL()), retained);
    await page.evaluate(() => {
      Reflect.deleteProperty(document, "hidden");
      document.dispatchEvent(new Event("visibilitychange"));
    });
    assert.equal(await canvas.evaluate(el => getComputedStyle(el).visibility), "hidden");
    await expectStopped(page);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await watchProgress(page);
    assert.equal(await canvas.evaluate(el => getComputedStyle(el).visibility), "visible");
  } finally {
    await context.close();
  }

  const mobile = await returningContext(browser, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true });
  try {
    await observeComets(mobile);
    await mobile.addInitScript(key => {
      localStorage.setItem(key, "paused");
    }, legacyKey);
    const page = await mobile.newPage();
    await page.goto(new URL("project/hazlo", pages).href);
    await page.getByRole("heading", { level: 1, name: "Hazlo" }).waitFor();
    await watchProgress(page);
    const canvas = page.locator(selector);
    assert.deepEqual(await canvas.evaluate(el => [el.width, el.height]), [585, 1266]);
    const mobilePixels = await composedPixels(page, 1e7, ".site-footer");
    await theme(page, "Dark");
    await page.locator(".site-footer-wordmark").click();
    await page.locator("#contact").waitFor();
    const mobileDarkPixels = await composedPixels(page, 1e7, ".site-footer");
    console.log(`Comet pixels composed on mobile case-study footer and Dark homepage footer: ${mobilePixels}, ${mobileDarkPixels}.`);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForFunction(() => document.querySelector(".golden-comet-background")?.width === 1266);
    const touchControl = motion(page, "MiniMe mouse tracking requires a mouse");
    assert.equal(await touchControl.isDisabled(), true);
    await touchControl.press("Enter");
    assert.equal(await page.evaluate(key => localStorage.getItem(key), miniMeKey), null);
    await watchProgress(page);
  } finally {
    await mobile.close();
  }

  const unsupported = await returningContext(browser, { viewport: { width: 1440, height: 900 } });
  try {
    await unsupported.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (...args) {
        if (this.classList.contains("golden-comet-background")) return null;
        return original.apply(this, args);
      };
    });
    const page = await unsupported.newPage();
    await page.goto(root.href);
    await page.getByRole("heading", { level: 1, name: "Kaushik Yellanki" }).waitFor();
    await page.waitForFunction(() => document.readyState === "complete");
    const control = motion(page, "Pause MiniMe mouse tracking");
    await control.waitFor();
    assert.equal(await control.isDisabled(), false);
    assert.equal(await page.locator(selector).getAttribute("data-running"), null);
    await control.press("Space");
    await motion(page, "Resume MiniMe mouse tracking").waitFor();
    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Technical Writing", exact: true }).click();
    await page.getByRole("heading", { level: 1, name: "Technical Writing and Reflections" }).waitFor();
  } finally {
    await unsupported.close();
  }
  console.log("Comet coverage passed: frame progress during MiniMe pause/resume, stable canvas, legacy storage, themes, routes, hidden and reduced motion, canvas failure, and mobile rotation.");
}
