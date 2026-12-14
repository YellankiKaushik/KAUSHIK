import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";

const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN
  ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium, devices } = requireTool("playwright");
const { default: AxeBuilder } = requireTool("@axe-core/playwright");
const root = process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/";
const pages = process.env.PORTFOLIO_PAGES_PREVIEW ?? "http://127.0.0.1:4173/KAUSHIK/";
const key = "kaushik:portfolio-tour:v1";
const steps = ["welcome", "navigation", "theme", "minime", "signal", "explore-work", "more-work",
  "project-discovery", "case-study", "experience", "skills", "education", "achievements", "events", "writing", "profiles", "assistant", "completion"];
const dialog = page => page.locator(".portfolio-tour[open]");
const replay = page => page.getByRole("button", { name: "Replay portfolio tour" });
const forward = (page, name = "Next") => dialog(page).getByRole("button", { name, exact: true }).click();

async function atStep(page, id) {
  await dialog(page).locator(`[data-step="${id}"]`).waitFor();
  if (id !== "welcome" && id !== "completion") {
    await dialog(page).locator(".portfolio-tour-spotlight:not([hidden])").waitFor({ timeout: 6000 });
  }
  await page.waitForFunction(() => {
    const active = document.activeElement;
    const panel = document.querySelector(".portfolio-tour-panel")?.getBoundingClientRect();
    const hole = document.querySelector(".portfolio-tour-spotlight:not([hidden])")?.getBoundingClientRect();
    if (!panel || active?.id !== "portfolio-tour-title" || panel.left < 0 || panel.top < 0 ||
      panel.right > innerWidth + 1 || panel.bottom > innerHeight + 1) return false;
    return !hole || panel.right <= hole.left || panel.left >= hole.right || panel.bottom <= hole.top || panel.top >= hole.bottom;
  }, undefined, { timeout: 6000 });
  assert.equal(await dialog(page).locator("progress").getAttribute("value"), String(steps.indexOf(id) + 1));
}

async function checkFullTour(browser, base, options, appearance, testAxe = true) {
  const context = await browser.newContext(options);
  try {
    if (appearance === "dark") await context.addInitScript(() => localStorage.setItem("kaushik:appearance", "dark"));
    const page = await context.newPage();
    const pageErrors = [];
    const chatRequests = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    page.on("request", request => { if (new URL(request.url()).pathname === "/api/portfolio-chat") chatRequests.push(request); });
    await page.goto(base);
    await atStep(page, "welcome");
    const entry = await page.evaluate(() => ({ url: location.href, title: document.title, history: history.length, y: scrollY }));
    assert.equal(await page.locator("html").getAttribute("data-theme"), appearance);
    if (options.reducedMotion === "reduce") assert.equal(await dialog(page).evaluate(el => getComputedStyle(el).animationName), "none");
    if (testAxe) {
      const axe = await new AxeBuilder({ page }).include(".portfolio-tour")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      assert.deepEqual(axe.violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), []);
    }
    await forward(page, "Start tour");
    const sawMenu = options.viewport.width < 1264;
    for (const id of steps.slice(1)) {
      await atStep(page, id);
      assert.equal(await page.locator(".nav-menu[open]").count(), id === "navigation" && sawMenu ? 1 : 0);
      if (id === "project-discovery") await page.locator("#portfolio-tour-preview #project-query").waitFor();
      if (id === "case-study") await page.locator("#portfolio-tour-preview .project-study-nav").waitFor();
      if (id === "writing") await page.locator("#portfolio-tour-preview .writing-heading").waitFor();
      if (id === "assistant") {
        assert.equal(await page.locator(".chat-dialog").count(), 0);
        assert.equal(await dialog(page).getByRole("list", { name: "Example questions" }).locator("li").count(), 2);
      }
      assert.deepEqual(await page.evaluate(() => ({ url: location.href, title: document.title, history: history.length })),
        { url: entry.url, title: entry.title, history: entry.history });
      if (process.env.PORTFOLIO_TOUR_SCREENSHOTS && ["navigation", "project-discovery", "assistant"].includes(id)) {
        await page.screenshot({ path: join(process.env.PORTFOLIO_TOUR_SCREENSHOTS, `${options.viewport.width}-${appearance}-${id}.png`) });
      }
      if (id !== "completion") await forward(page);
    }
    for (const id of [...steps].reverse().slice(1)) {
      await dialog(page).getByRole("button", { name: "Back", exact: true }).click();
      await atStep(page, id);
    }
    await forward(page, "Start tour");
    for (const id of steps.slice(1, -1)) {
      await atStep(page, id);
      await forward(page);
    }
    await forward(page, "Finish");
    await dialog(page).waitFor({ state: "hidden" });
    assert.equal(await page.evaluate(() => scrollY), entry.y);
    assert.equal(await page.evaluate(key => localStorage.getItem(key), key), "completed");
    assert.equal(await page.locator(".theme-trigger").getAttribute("aria-checked"), String(appearance === "dark"));
    assert.equal(await page.evaluate(() => localStorage.getItem("kaushik:minime-motion")), null);
    assert.deepEqual(chatRequests, []);
    assert.deepEqual(pageErrors, []);

    await page.reload();
    await page.waitForTimeout(750);
    assert.equal(await dialog(page).count(), 0);
    await replay(page).focus();
    await page.keyboard.press("Enter");
    await atStep(page, "welcome");
    for (let index = 0; index < 6; index++) {
      await page.keyboard.press("Tab");
      assert.equal(await dialog(page).evaluate(el => el.contains(document.activeElement)), true);
    }
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "hidden" });
    assert.equal(await replay(page).evaluate(el => el === document.activeElement), true);
    await replay(page).click();
    await dialog(page).getByRole("button", { name: "Close portfolio tour" }).click();
    await dialog(page).waitFor({ state: "hidden" });
    await replay(page).click();
    await dialog(page).getByRole("button", { name: "Skip tour" }).click();
    await dialog(page).waitFor({ state: "hidden" });
    console.log(`${appearance} ${options.viewport.width}px ${new URL(base).pathname}: all 18 steps in both directions, spotlight geometry, Finish, refresh, replay, keyboard, Close and Skip passed.`);
  } finally {
    await context.close();
  }
}

async function checkFallbacks(browser) {
  const context = await browser.newContext({ viewport: { width: 1024, height: 650 } });
  try {
    await context.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage blocked for tour test"); } });
    });
    const page = await context.newPage();
    let release;
    const delay = new Promise(resolve => { release = resolve; });
    const archiveChunk = /\/assets\/ProjectsArchive-[^/]+\.js$/;
    await page.route(archiveChunk, async route => { await delay; await route.fallback(); });
    await page.goto(new URL("newsletter", root).href);
    await atStep(page, "welcome");
    const startingTitle = await page.title();
    await forward(page, "Start tour");
    await atStep(page, "navigation");
    await page.setViewportSize({ width: 1440, height: 720 });
    await page.waitForFunction(() => !document.querySelector(".nav-menu").open);
    await page.setViewportSize({ width: 1024, height: 650 });
    await page.waitForFunction(() => document.querySelector(".nav-menu").open);

    await page.locator("[data-tour-target=theme]").evaluate(el => el.remove());
    await forward(page);
    await dialog(page).getByRole("status").waitFor();
    assert.match(await dialog(page).getByRole("status").innerText(), /feature preview is unavailable/);
    for (const id of ["minime", "signal", "explore-work", "more-work"]) {
      await forward(page);
      await atStep(page, id);
    }
    const request = page.waitForRequest(archiveChunk, { timeout: 6000 });
    await forward(page);
    await request;
    await dialog(page).locator('[data-step="project-discovery"]').waitFor();
    assert.equal(await page.locator("#portfolio-tour-preview #project-query").isVisible(), false);
    release();
    await atStep(page, "project-discovery");
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "hidden" });
    assert.equal(await page.title(), startingTitle);
    assert.equal(page.url(), new URL("newsletter", root).href);
    assert.equal(await page.evaluate(key => sessionStorage.getItem(key), key), "dismissed");
    await page.reload();
    await page.waitForTimeout(750);
    assert.equal(await dialog(page).count(), 0);
  } finally {
    await context.close();
  }

  const blocked = await browser.newContext();
  try {
    await blocked.addInitScript(() => {
      for (const name of ["localStorage", "sessionStorage"]) {
        Object.defineProperty(window, name, { get() { throw new Error("Storage blocked for tour test"); } });
      }
    });
    const page = await blocked.newPage();
    await page.goto(root);
    await atStep(page, "welcome");
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "hidden" });
    await page.getByRole("link", { name: "Explore my work", exact: true }).click();
    await page.waitForURL(new URL("#projects", root).href);
    await page.waitForTimeout(750);
    assert.equal(await dialog(page).count(), 0);
    await replay(page).click();
    await atStep(page, "welcome");
  } finally {
    await blocked.close();
  }
  console.log("Deep link, responsive menu resizing, missing target, delayed chunk and storage fallbacks passed.");
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  await checkFullTour(browser, root, { viewport: { width: 1440, height: 900 } }, "light");
  await checkFullTour(browser, pages, { ...devices["Pixel 7"], viewport: { width: 390, height: 844 }, reducedMotion: "reduce" }, "dark");
  await checkFallbacks(browser);
} finally {
  await browser.close();
}
