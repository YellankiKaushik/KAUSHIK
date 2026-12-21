import { returningContext } from "./returning-visitor.mjs";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";
import { observeComets } from "./comets.mjs";

const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN
  ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium, devices } = requireTool("playwright");
const { AxeBuilder } = requireTool("@axe-core/playwright");
const spriteSelector = ".minime-sprite";
const viewport = { width: 1440, height: 900 };
const pages = process.env.PORTFOLIO_PAGES_PREVIEW ?? "http://127.0.0.1:4173/KAUSHIK/";
const root = process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/";
const namedHost = process.env.MINIME_NON_LOOPBACK_PREVIEW;
const pauseTracking = page => page.getByRole("button", { name: "Pause MiniMe mouse tracking", exact: true });
const resumeTracking = page => page.getByRole("button", { name: "Resume MiniMe mouse tracking", exact: true });
const isMiniMe = request => /minime.*\.(js|css|webp)(\?|$)/i.test(request.url());
const go = async (page, url) => assert.ok((await page.goto(url))?.ok(), url);
const waitMotion = (page, mode) => page.locator(`${spriteSelector}[data-motion='${mode}']`).waitFor();
const betweenFrames = page => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));

async function compareAxe(page, baseline) {
  const scan = async target => (await new AxeBuilder({ page: target }).analyze()).violations
    .flatMap(({ id, nodes }) => nodes.map(node => `${id} ${JSON.stringify(node.target)}`));
  const original = await scan(baseline);
  const issues = await scan(page);
  assert.deepEqual(issues.filter(issue => !original.includes(issue)), []);
}

function askFocus(context) {
  return context.addInitScript(() => localStorage.setItem("kaushik:appearance", "light"));
}

async function checkMounted(browser, url, { extensive = false } = {}) {
  const context = await returningContext(browser, { viewport });
  try {
    await askFocus(context);
    await observeComets(context);
    await context.addInitScript(() => {
      const tracker = /MiniMeCursorTracker/i;
      const qa = window.qaMiniMeWork = { pending: new Set(), timers: new Set(), peak: 0, pointerListeners: 0 };
      const addListener = window.addEventListener;
      const requestFrame = window.requestAnimationFrame;
      const cancelFrame = window.cancelAnimationFrame;
      const setTimer = window.setTimeout;
      const clearTimer = window.clearTimeout;
      window.addEventListener = function (type, listener, options) {
        if (type === "pointermove" && tracker.test(new Error().stack)) {
          qa.pointerListeners++;
          options?.signal?.addEventListener("abort", () => qa.pointerListeners--, { once: true });
        }
        return addListener.call(this, type, listener, options);
      };
      window.requestAnimationFrame = function (callback) {
        if (!tracker.test(new Error().stack)) return requestFrame.call(this, callback);
        const id = requestFrame.call(this, now => {
          qa.pending.delete(id);
          callback(now);
        });
        qa.pending.add(id);
        qa.peak = Math.max(qa.peak, qa.pending.size);
        return id;
      };
      window.cancelAnimationFrame = function (id) {
        qa.pending.delete(id);
        return cancelFrame.call(this, id);
      };
      window.setTimeout = function (callback, delay, ...args) {
        if (!tracker.test(new Error().stack)) return setTimer.call(this, callback, delay, ...args);
        const id = setTimer.call(this, (...values) => {
          qa.timers.delete(id);
          callback(...values);
        }, delay, ...args);
        qa.timers.add(id);
        return id;
      };
      window.clearTimeout = function (id) {
        qa.timers.delete(id);
        return clearTimer.call(this, id);
      };
    });
    await context.route("**/api/portfolio-chat", route => route.fulfill({ status: 503, json: { error: "QA fixture" } }));
    const page = await context.newPage();
    const errors = [];
    const requests = [];
    const motionRequests = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", event => {
      if (event.type() === "error") errors.push([event.text(), event.location().url.split("?")[0]]);
    });
    page.on("request", request => {
      if (isMiniMe(request)) requests.push(request.url());
      if (["fetch", "xhr", "ping", "websocket"].includes(request.resourceType())) motionRequests.push(request.url());
    });
    await go(page, url);
    const sprite = page.locator(spriteSelector);
    await sprite.waitFor({ state: "attached" });
    assert.equal(requests.filter(url => url.endsWith(".js")).length, 1);
    assert.equal(await page.evaluate(() => {
      const tracker = performance.getEntriesByType("resource").find(entry => /MiniMeCursorTracker-.*\.js$/.test(entry.name));
      return Boolean(tracker && tracker.startTime >= performance.getEntriesByType("navigation")[0].domComplete);
    }), true);
    assert.equal(await sprite.isVisible(), false);
    assert.equal(requests.filter(url => url.endsWith(".webp")).length, 0);
    await page.mouse.move(180, 280);
    await waitMotion(page, "idle");
    assert.deepEqual(await sprite.evaluate(el => {
      window.qaMiniMe = el;
      const image = el.querySelector("img");
      const style = getComputedStyle(el);
      const box = el.getBoundingClientRect();
      return [el.getAttribute("aria-hidden"), el.tabIndex, image.draggable, image.naturalWidth, image.naturalHeight,
        style.pointerEvents, style.userSelect, style.position, el.contains(document.elementFromPoint(box.x + 20, box.y + 20))];
    }), ["true", -1, false, 890, 128, "none", "none", "fixed", false]);
    assert.equal(requests.filter(url => url.endsWith(".webp")).length, 1);
    assert.ok(requests.every(path => new URL(path).pathname.startsWith(new URL(url).pathname + "assets/")));

    const idleFrame = await sprite.getAttribute("data-frame");
    await page.waitForFunction(([selector, first]) => document.querySelector(selector)?.dataset.frame !== first,
      [spriteSelector, idleFrame]);
    const storage = () => page.evaluate(() => [JSON.stringify(localStorage), JSON.stringify(sessionStorage)]);
    const storageBeforeMotion = await storage();
    const requestsBeforeMotion = motionRequests.length;
    const moving = async (x, y, direction) => {
      const before = await sprite.boundingBox();
      await page.mouse.move(x, y);
      await waitMotion(page, "walk");
      await page.waitForFunction(({ selector, before, direction }) => {
        const el = document.querySelector(selector);
        const box = el.getBoundingClientRect();
        return Math.hypot(box.x - before.x, box.y - before.y) > 18 &&
          (!direction || new DOMMatrixReadOnly(getComputedStyle(el).transform).a === direction);
      }, { selector: spriteSelector, before, direction });
    };
    await moving(1060, 360, 1);
    await page.locator(`${spriteSelector}[data-motion='walk'][data-frame='2']`).waitFor();
    await waitMotion(page, "idle");
    const arrived = await sprite.boundingBox();
    assert.ok(Math.abs(arrived.x + arrived.width / 2 - (1060 - 68)) <= 10);
    await moving(1080, 560, 1);
    await waitMotion(page, "idle");
    await moving(200, 410, -1);
    assert.equal(motionRequests.length, requestsBeforeMotion);
    assert.deepEqual(await storage(), storageBeforeMotion);

    for (const [x, y] of [[360, 540], [330, 530], [400, 560], [200, 540]]) await page.mouse.move(x, y);
    await waitMotion(page, "idle");
    const initialScroll = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 460);
    await page.waitForFunction(value => scrollY > value, initialScroll);
    await sprite.waitFor();

    await page.mouse.move(4, 180);
    await waitMotion(page, "walk");
    const appearance = page.getByRole("switch", { name: "Dark mode" });
    for (const theme of ["Dark", "Light"]) {
      await appearance.press("Enter");
      assert.equal(await sprite.evaluate(el => el === window.qaMiniMe), true);
      await page.locator(`html[data-theme="${theme.toLowerCase()}"]`).waitFor();
      if (process.env.MINIME_SCREENSHOTS && extensive) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.mouse.move(565, 780);
        await waitMotion(page, "idle");
        await page.mouse.move(1040, 780);
        await waitMotion(page, "walk");
        await sprite.and(page.locator("[data-frame='3']")).waitFor();
        await page.screenshot({ path: join(process.env.MINIME_SCREENSHOTS, `minime-${theme.toLowerCase()}.png`) });
      }
    }

    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Engineering Projects" }).click();
    await page.waitForURL("**/projects");
    await page.locator(".archive-grid a[href$='/project/hazlo']").first().click();
    await page.waitForURL("**/project/hazlo");
    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Technical Writing", exact: true }).click();
    await page.getByRole("heading", { name: "Technical Writing and Reflections", level: 1 }).waitFor();
    await page.locator(".brand").click();
    await page.locator("#home h1").waitFor();
    assert.equal(await sprite.count(), 1);
    assert.equal(await sprite.evaluate(el => el === window.qaMiniMe), true);

    const launcher = page.locator(".chat-trigger");
    await launcher.press("Enter");
    const input = page.getByRole("dialog").getByRole("textbox");
    await input.fill("What is Kaushik's email address?");
    await input.press("Enter");
    await page.getByRole("log").getByText(/kaushikyellanki@gmail\.com/).waitFor();
    await input.hover();
    assert.equal(await sprite.isVisible(), false);
    await input.press("Escape");
    assert.equal(await launcher.evaluate(el => document.activeElement === el), true);

    if (extensive) {
      // The real sticky header suppresses the sprite. Synthetic coordinates also exercise the geometric top edge.
      await page.mouse.move(1, 1);
      assert.equal(await sprite.isVisible(), false);
      for (const [x, y] of [[0, 0], [1439, 0], [0, 899], [1439, 899], [720, 899], [1439, 450]]) {
        await page.evaluate(([clientX, clientY]) => window.dispatchEvent(new PointerEvent("pointermove", {
          clientX, clientY, pointerType: "mouse",
        })), [x, y]);
        await sprite.waitFor();
        await betweenFrames(page);
        await waitMotion(page, "idle");
        const box = await sprite.boundingBox();
        assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= viewport.width && box.y + box.height <= viewport.height);
      }
      await page.setViewportSize({ width: 1000, height: 650 });
      await page.waitForFunction(selector => document.querySelector(selector)?.getBoundingClientRect().right <= 1000, spriteSelector);
      await page.setViewportSize({ width: 620, height: 650 });
      await sprite.waitFor({ state: "hidden" });
      await page.setViewportSize(viewport);

      await page.mouse.move(100, 300);
      await sprite.waitFor();
      const title = page.locator("#home h1");
      const box = await title.boundingBox();
      await page.mouse.move(box.x + 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * .8, box.y + box.height / 2, { steps: 10 });
      await page.mouse.up();
      assert.ok((await page.evaluate(() => getSelection().toString())).length > 0);
      await page.evaluate(() => getSelection().removeAllRanges());

      for (const stop of ["blur", "pointerout", "visibilitychange"]) {
        await page.mouse.move(155, 310);
        await sprite.waitFor();
        await page.evaluate(type => {
          if (type === "visibilitychange") {
            Object.defineProperty(document, "hidden", { configurable: true, value: true });
            document.dispatchEvent(new Event(type));
          } else window.dispatchEvent(type === "pointerout" ? new PointerEvent(type, { pointerType: "mouse" }) : new Event(type));
        }, stop);
        await sprite.waitFor({ state: "hidden" });
        await page.evaluate(() => {
          if (Object.hasOwn(document, "hidden")) {
            Reflect.deleteProperty(document, "hidden");
            document.dispatchEvent(new Event("visibilitychange"));
          }
        });
        await betweenFrames(page);
        assert.equal(await sprite.isVisible(), false);
        assert.equal(await page.evaluate(() => window.qaMiniMeWork.pending.size), 0);
      }
      await page.mouse.move(260, 310);
      await sprite.waitFor();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await sprite.waitFor({ state: "detached" });
      await page.mouse.move(280, 320);
      assert.equal(await sprite.isVisible(), false);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await sprite.waitFor({ state: "attached" });
      await page.mouse.move(300, 340);
      await sprite.waitFor();

      const baseline = await context.newPage();
      await go(baseline, url);
      assert.equal(await baseline.locator(spriteSelector).isVisible(), false);
      await page.bringToFront();
      await page.mouse.move(400, 340);
      await sprite.waitFor();
      await compareAxe(page, baseline);
    }
    const work = () => page.evaluate(() => {
      const { pointerListeners, pending, timers } = window.qaMiniMeWork;
      return [pointerListeners, pending.size, timers.size];
    });
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.mouse.move(250, 350);
    await waitMotion(page, "idle");
    assert.equal((await work())[0], 1);
    await page.waitForFunction(() => window.qaMiniMeWork.timers.size === 1);
    const frames = await page.evaluate(() => window.qaComets.frames);
    await pauseTracking(page).press("Enter");
    assert.equal(await sprite.count(), 0);
    assert.deepEqual(await work(), [0, 0, 0]);
    await page.mouse.move(900, 480, { steps: 6 });
    await page.waitForFunction(before => window.qaComets.frames > before + 3, frames);
    assert.equal(await sprite.count(), 0);
    assert.deepEqual(await work(), [0, 0, 0]);
    if (process.env.MINIME_SCREENSHOTS && extensive) {
      await page.screenshot({ path: join(process.env.MINIME_SCREENSHOTS, "minime-paused.png") });
    }
    for (let i = 0; i < 6; i++) {
      await resumeTracking(page).press("Space");
      await sprite.waitFor({ state: "attached" });
      assert.equal(await sprite.count(), 1);
      assert.equal((await work())[0], 1);
      await pauseTracking(page).press("Space");
      await sprite.waitFor({ state: "detached" });
      assert.deepEqual(await work(), [0, 0, 0]);
    }
    await resumeTracking(page).click();
    await sprite.waitFor({ state: "attached" });
    await page.mouse.move(360, 440);
    await waitMotion(page, "idle");
    await moving(820, 480, 1);
    assert.deepEqual(await page.evaluate(() => [window.qaMiniMeWork.peak, window.qaMiniMeWork.pointerListeners, window.qaComets.contexts]), [1, 1, 1]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
    console.log(`MiniMe motion, overlays, routes, themes and Comet Rain passed at ${new URL(url).pathname}`);
  } finally {
    await context.close();
  }
}

async function checkNoSprite(browser, url, options = {}) {
  const context = await returningContext(browser, options);
  try {
    const page = await context.newPage();
    const requests = [];
    page.on("request", request => { if (isMiniMe(request)) requests.push(request.url()); });
    await go(page, url);
    if (options.hasTouch) await page.touchscreen.tap(145, 320);
    else await page.mouse.move(180, 320);
    await betweenFrames(page);
    assert.equal(await page.locator(spriteSelector).count(), 0);
    assert.deepEqual(requests, []);
  } finally {
    await context.close();
  }
}

async function checkFailedAtlas(browser) {
  const context = await returningContext(browser, { viewport });
  const page = await context.newPage();
  try {
    const atlas = "**/minime-idle-walk-*.webp";
    await page.route(atlas, route => route.abort());
    await go(page, root);
    const sprite = page.locator(spriteSelector);
    await sprite.waitFor({ state: "attached" });
    const failure = page.waitForEvent("requestfailed", { predicate: request => request.url().endsWith(".webp") });
    await page.mouse.move(250, 410);
    await failure;
    await page.waitForFunction(selector => !document.querySelector(`${selector} img`)?.hasAttribute("src"), spriteSelector);
    assert.equal(await sprite.isVisible(), false);
    await page.unroute(atlas);
    await page.evaluate(() => window.dispatchEvent(new PointerEvent("pointerout", { pointerType: "mouse" })));
    await page.mouse.move(290, 410);
    await sprite.waitFor();
    assert.equal(await sprite.count(), 1);
  } finally {
    await context.close();
  }
}

async function checkHybrid(browser) {
  const context = await returningContext(browser, { viewport, hasTouch: true });
  try {
    // Model adding and removing a mouse while the browser's real touch input remains enabled.
    await context.addInitScript(() => {
      const match = window.matchMedia.bind(window);
      const fine = Object.assign(new EventTarget(), { matches: true });
      window.matchMedia = query => query === "(any-hover: hover) and (any-pointer: fine)" ? fine : match(query);
      window.qaFine = fine;
    });
    const page = await context.newPage();
    await go(page, root);
    const sprite = page.locator(spriteSelector);
    await sprite.waitFor({ state: "attached" });
    await page.touchscreen.tap(120, 320);
    assert.equal(await sprite.isVisible(), false);
    await page.mouse.move(200, 340);
    await sprite.waitFor();
    await page.touchscreen.tap(120, 320);
    await sprite.waitFor({ state: "hidden" });
    await page.mouse.move(220, 350);
    await sprite.waitFor();
    await page.evaluate(() => {
      window.qaFine.matches = false;
      window.qaFine.dispatchEvent(new Event("change"));
    });
    await sprite.waitFor({ state: "hidden" });
    await page.mouse.move(250, 360);
    assert.equal(await sprite.isVisible(), false);
    await page.evaluate(() => {
      window.qaFine.matches = true;
      window.qaFine.dispatchEvent(new Event("change"));
    });
    await sprite.waitFor({ state: "attached" });
    await page.mouse.move(280, 370);
    await sprite.waitFor();
  } finally {
    await context.close();
  }
}

async function checkPreference(browser) {
  const context = await returningContext(browser, { viewport });
  try {
    const page = await context.newPage();
    const sibling = await context.newPage();
    await go(page, root);
    await go(sibling, root);
    await page.evaluate(() => {
      localStorage.setItem("kaushik:minime-motion", "unexpected");
      localStorage.setItem("kaushik:comet-motion", "paused");
    });
    await page.reload();
    await pauseTracking(page).waitFor();
    await pauseTracking(page).click();
    await resumeTracking(sibling).waitFor();
    for (const [label, path] of [
      ["Engineering Projects", "projects"], ["Technology Events", "events"],
      ["Professional Experience", "experience"], ["Challenges & Participation", "experience/challenge-participation"],
      ["Technical Writing", "writing"], ["Get in Touch", "#contact"],
    ]) {
      await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: label, exact: true }).click();
      await page.waitForURL(new URL(path, root).href);
      assert.equal(await page.locator(spriteSelector).count(), 0);
      await resumeTracking(page).waitFor();
    }
    assert.equal(await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Signal Daily", exact: true }).getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/");
    await page.goBack();
    await resumeTracking(page).waitFor();
    await page.goForward();
    await page.reload();
    await resumeTracking(page).waitFor();
    await page.getByRole("switch", { name: "Dark mode" }).click();
    await resumeTracking(page).waitFor();
    assert.deepEqual(await page.evaluate(() => [localStorage.getItem("kaushik:minime-motion"),
      localStorage.getItem("kaushik:comet-motion"), localStorage.getItem("kaushik:appearance")]), ["paused", "paused", "dark"]);
    await resumeTracking(page).press("Space");
    await pauseTracking(sibling).waitFor();
    await page.reload();
    await page.locator(spriteSelector).waitFor({ state: "attached" });
  } finally {
    await context.close();
  }

  const blocked = await returningContext(browser, { viewport });
  try {
    await blocked.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new DOMException("Storage blocked", "SecurityError"); } });
    });
    const page = await blocked.newPage();
    await go(page, root);
    await pauseTracking(page).click();
    await resumeTracking(page).click();
    await page.locator(spriteSelector).waitFor({ state: "attached" });
  } finally {
    await blocked.close();
  }
  console.log("MiniMe preference passed across routes, reload, themes, tabs and blocked storage.");
}

async function checkPauseDuringLoad(browser) {
  const context = await returningContext(browser, { viewport });
  try {
    const page = await context.newPage();
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route("**/MiniMeCursorTracker-*.js", async route => {
      await gate;
      await route.fallback();
    });
    const request = page.waitForRequest(request => /MiniMeCursorTracker-.*\.js$/.test(request.url()));
    await page.goto(root, { waitUntil: "domcontentloaded" });
    await request;
    for (let i = 0; i < 4; i++) {
      await pauseTracking(page).press("Enter");
      await resumeTracking(page).press("Space");
    }
    await pauseTracking(page).press("Enter");
    const finished = page.waitForEvent("requestfinished", { predicate: request => /MiniMeCursorTracker-.*\.js$/.test(request.url()) });
    release();
    await finished;
    await betweenFrames(page);
    assert.equal(await page.locator(spriteSelector).count(), 0);
    await resumeTracking(page).press("Enter");
    const sprite = page.locator(spriteSelector);
    await sprite.waitFor({ state: "attached" });
    console.log("MiniMe remains unmounted when its deferred import completes while paused.");

    const atlasPattern = "**/minime-idle-walk-*.webp";
    let releaseAtlas;
    const atlasGate = new Promise(resolve => { releaseAtlas = resolve; });
    await page.route(atlasPattern, async route => {
      await atlasGate;
      await route.fallback();
    });
    const atlasRequest = page.waitForRequest(request => /minime-idle-walk-.*\.webp$/.test(request.url()));
    await page.mouse.move(250, 410);
    await atlasRequest;
    await pauseTracking(page).press("Enter");
    await sprite.waitFor({ state: "detached" });
    releaseAtlas();
    await page.unroute(atlasPattern, undefined, { behavior: "wait" });
    await betweenFrames(page);
    assert.equal(await sprite.count(), 0);
    await resumeTracking(page).press("Enter");
    await sprite.waitFor({ state: "attached" });
    await page.mouse.move(290, 410);
    await sprite.waitFor();
    console.log("MiniMe safely resumes after pausing during sprite loading.");
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch({ channel: "chrome", args: namedHost
  ? [`--host-resolver-rules=MAP ${new URL(namedHost).hostname} 127.0.0.1`] : [] });
try {
  await checkNoSprite(browser, root, devices["Pixel 7"]);
  await checkNoSprite(browser, root, { viewport, reducedMotion: "reduce" });
  await checkMounted(browser, namedHost ?? root, { extensive: true });
  await checkMounted(browser, pages);
  await checkHybrid(browser);
  await checkFailedAtlas(browser);
  await checkPreference(browser);
  await checkPauseDuringLoad(browser);
  console.log("MiniMe exclusion, accessibility and recovery checks passed.");
} finally {
  await browser.close();
}
