import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

// A disposable extension in a dedicated ignored profile is used solely to set
// real tab zoom. This is not CSS zoom, viewport resizing or pinch zoom.
const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium } = process.env.PORTFOLIO_PLAYWRIGHT ? requireTool(process.env.PORTFOLIO_PLAYWRIGHT) : requireTool("playwright");
const base = new URL(process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/");
assert.ok(["localhost", "127.0.0.1"].includes(base.hostname));
const workspace = resolve(`zoom-qa-${process.pid}.local`);
const extension = join(workspace, "extension");
await mkdir(extension, { recursive: true });
await writeFile(join(extension, "manifest.json"), JSON.stringify({ manifest_version: 3, name: "Local portfolio zoom QA", version: "1.0", permissions: ["tabs"], background: { service_worker: "worker.js" } }));
await writeFile(join(extension, "worker.js"), "// Disposable test worker; no network or data collection.\nchrome.runtime.onInstalled.addListener(() => {});\n");
const context = await chromium.launchPersistentContext(join(workspace, "profile"), {
  channel: "chromium", headless: true, viewport: null,
  reducedMotion: "reduce", args: ["--window-size=1440,900", `--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
});
try {
  await context.route("**/*", route => new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort());
  await context.addInitScript(() => sessionStorage.setItem("kaushik:portfolio-tour:v1", "dismissed"));
  const worker = context.serviceWorkers()[0] ?? await context.waitForEvent("serviceworker", { timeout: 10000 });
  const page = context.pages()[0] ?? await context.newPage();
  await page.goto(base.href); await page.locator("#home h1").waitFor();
  const original = await page.evaluate(() => ({ width: innerWidth, dpr: devicePixelRatio }));
  for (const zoom of [1.25, 2]) {
    const confirmed = await worker.evaluate(async ({ target, zoom }) => {
      const tab = (await chrome.tabs.query({})).find(tab => tab.url === target);
      if (!tab || tab.id === undefined) throw new Error("Could not find the isolated localhost tab");
      await chrome.tabs.setZoom(tab.id, zoom);
      return chrome.tabs.getZoom(tab.id);
    }, { target: page.url(), zoom });
    assert.equal(confirmed, zoom);
    for (const theme of ["light", "dark"]) {
      await page.evaluate(mode => localStorage.setItem("kaushik:appearance", mode), theme);
      await page.reload(); await page.locator("#home h1").waitFor();
      await page.evaluate(() => document.fonts.ready.then(() => true));
      const viewport = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth, dpr: devicePixelRatio }));
      assert.ok(Math.abs(viewport.width * zoom - original.width) < 4 && Math.abs(viewport.dpr / original.dpr - zoom) < 0.02, "Actual CSS viewport and pixel ratio must reflect tab zoom");
      assert.equal(await page.locator("html").getAttribute("data-theme"), theme);
      assert.ok(viewport.scroll <= viewport.width + 1, `${zoom} ${theme} viewport overflow`);
      await page.locator("#contact").getByRole("button", { name: "Send a Message" }).click();
      const card = await page.locator("#contact .contact-card").evaluate(el => ({ scroll: el.scrollWidth, client: el.clientWidth, right: el.getBoundingClientRect().right, width: innerWidth }));
      assert.ok(card.scroll <= card.client + 1 && card.right <= card.width + 1, `${zoom} ${theme} contact overflow`);
      await page.getByRole("button", { name: "Back", exact: true }).click();
      console.log(`${zoom * 100}% actual tab zoom, ${theme}: ${JSON.stringify(viewport)}, contact geometry passed`);
    }
  }
} finally { await context.close(); }
