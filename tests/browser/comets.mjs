import assert from "node:assert/strict";

const selector = ".golden-comet-background";
const motionKey = "kaushik:comet-motion";
const trigger = page => page.getByRole("button", { name: /^Appearance:/ });
const motion = (page, name) => page.getByRole("menuitem", { name, exact: true });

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
  await trigger(page).click();
  await page.getByRole("menuitemradio", { name: new RegExp(`^${label}`) }).click();
}

async function expectStopped(page) {
  const frames = await page.evaluate(() => window.qaComets.frames);
  await page.waitForTimeout(220);
  assert.equal(await page.evaluate(() => window.qaComets.frames), frames);
}

export async function checkCometBehavior(browser, root, pages) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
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
    await theme(page, "Auto");
    await watchProgress(page);
    await page.locator(".pub-link").click();
    await page.getByRole("heading", { name: "Signal Daily", level: 1 }).waitFor();
    await page.goBack();
    await page.getByRole("heading", { name: "Kaushik Yellanki", level: 1 }).waitFor();
    await watchProgress(page);
    assert.equal(await canvas.evaluate(el => el === window.qaCometCanvas), true);
    // toDataURL uses the same context internally. Only the engine requests getContext.
    assert.equal(await page.evaluate(() => window.qaComets.contexts), 1);

    await trigger(page).press("Enter");
    const appearanceMenu = page.getByRole("menu", { name: "Appearance" });
    await appearanceMenu.waitFor();
    await appearanceMenu.getByRole("menuitemradio").and(page.locator(":focus")).waitFor();
    await page.keyboard.press("End");
    const pause = motion(page, "Pause comet animation");
    await pause.and(page.locator(":focus")).waitFor();
    assert.equal(await pause.evaluate(el => el === document.activeElement), true);
    await page.keyboard.press("Enter");
    await trigger(page).and(page.locator(":focus")).waitFor();
    assert.equal(await trigger(page).evaluate(el => el === document.activeElement), true);
    await expectStopped(page);
    assert.equal(await canvas.evaluate(el => getComputedStyle(el).visibility), "hidden");
    assert.equal(await page.evaluate(key => localStorage.getItem(key), motionKey), "paused");
    await theme(page, "Light");
    await expectStopped(page);
    await page.reload();
    await canvas.waitFor({ state: "attached" });
    assert.equal(await canvas.getAttribute("width"), "1");
    await expectStopped(page);
    await trigger(page).click();
    await motion(page, "Resume comet animation").click();
    await watchProgress(page);

    // A reduced-motion change in the background must also hide the last drawn frame.
    const retained = await canvas.evaluate(el => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
      return el.toDataURL();
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await trigger(page).click();
    assert.equal(await motion(page, "Comet animation off (reduced motion)").getAttribute("aria-disabled"), "true");
    await page.keyboard.press("Escape");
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

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true });
  try {
    await observeComets(mobile);
    await mobile.addInitScript(key => {
      localStorage.setItem(key, "malformed");
      const store = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new Error("Storage blocked in fixture");
        return store.call(this, name, value);
      };
    }, motionKey);
    const page = await mobile.newPage();
    await page.goto(new URL("project/hazlo", pages).href);
    await page.getByRole("heading", { level: 1, name: "Hazlo" }).waitFor();
    await watchProgress(page);
    const canvas = page.locator(selector);
    assert.deepEqual(await canvas.evaluate(el => [el.width, el.height]), [585, 1266]);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForFunction(() => document.querySelector(".golden-comet-background")?.width === 1266);
    await trigger(page).tap();
    await motion(page, "Pause comet animation").tap();
    await expectStopped(page);
    await trigger(page).tap();
    await motion(page, "Resume comet animation").tap();
    await watchProgress(page);
  } finally {
    await mobile.close();
  }

  const unsupported = await browser.newContext();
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
    await trigger(page).click();
    assert.equal(await motion(page, "Comet animation unavailable").getAttribute("aria-disabled"), "true");
    await page.keyboard.press("Escape");
    await page.locator(".pub-link").click();
    await page.getByRole("heading", { level: 1, name: "Signal Daily" }).waitFor();
  } finally {
    await unsupported.close();
  }
  console.log("Comet coverage passed: shared canvas, appearance/history, hidden and reduced motion, pause, storage, canvas failure, and mobile rotation.");
}
