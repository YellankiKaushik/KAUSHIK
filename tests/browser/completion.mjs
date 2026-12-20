import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { returningContext } from "./returning-visitor.mjs";

const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium, firefox, webkit } = process.env.PORTFOLIO_PLAYWRIGHT
  ? requireTool(process.env.PORTFOLIO_PLAYWRIGHT) : requireTool("playwright");
const bases = [new URL(process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/"), new URL(process.env.PORTFOLIO_PAGES_PREVIEW ?? "http://127.0.0.1:4173/KAUSHIK/")];
for (const base of bases) assert.ok(["127.0.0.1", "localhost"].includes(base.hostname));
const sitemap = await readFile(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const details = [...sitemap.matchAll(/<loc>https:\/\/kaaush\.vercel\.app(\/(?:project|event)\/[^<]+)<\/loc>/g)].map(item => item[1]);
for (const base of bases) {
  for (const path of details) {
    const response = await fetch(new URL(path.slice(1) + "/", base));
    assert.ok(response.ok, path);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="https://kaaush.vercel.app${path}"`), path);
    assert.doesNotMatch(html, /<title>Kaushik Yellanki \| AI Software Engineer<\/title>/);
  }
  console.log(`Initial directory HTML metadata: ${details.length}/${details.length} at ${base.pathname}`);
}

let failed = false;
for (const engine of [chromium, firefox, webkit]) {
  let browser;
  try {
    browser = await engine.launch(engine === chromium ? { channel: "chrome" } : {});
  } catch (error) {
    if (engine === chromium) failed = true;
    console.log(`${engine.name()} unavailable: ${String(error.message).split("\n")[0]}`); continue;
  }
  try {
    for (const width of [320, 360, 390, 768, 1024, 1440]) for (const appearance of ["light", "dark"]) {
      const context = await returningContext(browser, { viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
      try {
        await context.addInitScript(mode => localStorage.setItem("kaushik:appearance", mode), appearance);
        await context.route("**/*", route => bases.some(base => new URL(route.request().url()).origin === base.origin) ? route.continue() : route.abort());
        const page = await context.newPage();
        const base = bases[width < 600 ? 1 : 0];
        await page.goto(base.href); await page.locator("#home h1").waitFor();
        await page.evaluate(() => document.fonts.ready.then(() => true));
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${engine.name()} ${width} ${appearance} overflow`);
        assert.equal(await page.locator("html").getAttribute("data-theme"), appearance);
        assert.match(await page.locator("#projects .project-feature").first().locator(".project-context").textContent(), /Prototype/);
        if (engine === chromium && process.env.PORTFOLIO_COMPLETION_SCREENSHOTS && ((width === 1440 && appearance === "light") || (width === 360 && appearance === "dark"))) {
          await mkdir(process.env.PORTFOLIO_COMPLETION_SCREENSHOTS, { recursive: true });
          await page.screenshot({ path: join(process.env.PORTFOLIO_COMPLETION_SCREENSHOTS, `home-${width}-${appearance}.png`), animations: "disabled" });
          await page.locator("#projects").scrollIntoViewIfNeeded();
          await page.locator("#projects .project-feature").first().scrollIntoViewIfNeeded();
          await page.screenshot({ path: join(process.env.PORTFOLIO_COMPLETION_SCREENSHOTS, `selected-work-${width}-${appearance}.png`), animations: "disabled" });
        }
        await page.getByRole("link", { name: "Skip to content" }).focus();
        await page.keyboard.press("Enter");
        await page.waitForFunction(() => document.activeElement?.id === "main-content");
        await page.goto(new URL("project/hazlo/", base).href);
        await page.getByRole("heading", { level: 1, name: "Hazlo" }).waitFor();
        await page.waitForFunction(() => document.title === "Hazlo | Kaushik Yellanki");
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      } finally { await context.close(); }
      console.log(`${engine.name()} ${width}px ${appearance}: home, keyboard skip, detail, metadata, geometry passed`);
    }
  } catch (error) { failed = true; console.error(`${engine.name()} failed: ${error.message}`); }
  finally { await browser.close(); }
}
if (failed) process.exitCode = 1;
