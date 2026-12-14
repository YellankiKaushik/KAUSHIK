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
    await page.locator(".pub-link").click();
    await page.getByRole("heading", { name: "Signal Daily", level: 1 }).waitFor();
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
    await page.locator(".pub-link").click();
    await page.getByRole("heading", { level: 1, name: "Signal Daily" }).waitFor();
  } finally {
    await unsupported.close();
  }
  console.log("Comet coverage passed: frame progress during MiniMe pause/resume, stable canvas, legacy storage, themes, routes, hidden and reduced motion, canvas failure, and mobile rotation.");
}
