import { returningContext } from "./returning-visitor.mjs";
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN
  ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium, webkit } = requireTool("playwright");
const { AxeBuilder } = requireTool("@axe-core/playwright");
const root = new URL(process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/");
const pages = new URL(process.env.PORTFOLIO_PAGES_PREVIEW ?? "http://127.0.0.1:4173/KAUSHIK/");
const output = process.env.PORTFOLIO_EVENT_SCREENSHOTS;
if (output) mkdirSync(output, { recursive: true });
const screenshot = async (page, name) => {
  if (output) await page.screenshot({ path: join(output, name + ".png"), animations: "disabled" });
};
const heading = page => page.getByRole("heading", { level: 1 });
const goto = async (page, base, path) => assert.ok((await page.goto(new URL(path, base).href))?.ok(), path);
const layout = async page => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

async function checkInteraction(browser) {
  const context = await returningContext(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await goto(page, root, "#community");
  await page.getByRole("heading", { name: "Technology Events and Community Meetups" }).waitFor();
  assert.equal(await page.locator("#community .event-card").count(), 4);
  const entryScripts = await page.evaluate(() => performance.getEntriesByType("resource").map(entry => entry.name));
  assert.ok(!entryScripts.some(url => /eventCatalog-|EventsArchive-|EventDetail-|pghyd-meetup-13-/.test(url)));
  await page.getByRole("link", { name: "Explore All Events", exact: true }).click();
  await heading(page).filter({ hasText: "Technology Events and Community Meetups" }).waitFor();
  const search = page.getByRole("searchbox", { name: "Search events" });
  await search.fill("nonsense query");
  await page.getByRole("heading", { name: "No matching events" }).waitFor();
  await page.getByRole("button", { name: "Reset search and filters" }).click();
  await page.getByRole("status").filter({ hasText: "34 of 34 events" }).waitFor();
  await page.locator(".project-filters > summary").click();
  await page.locator(".project-filter-group > summary").filter({ hasText: "Participation" }).click();
  const participation = page.getByRole("checkbox", { name: /Participation unconfirmed/ });
  assert.equal(await participation.isChecked(), false);
  // The controlled input settles when React Router commits the new URL state.
  await participation.click();
  await page.waitForURL(url => url.searchParams.get("role") === "participation-unconfirmed");
  await page.getByRole("status").filter({ hasText: "5 of 34 events" }).waitFor();
  assert.equal(await participation.isChecked(), true);
  await page.locator(".project-filter-group > summary").filter({ hasText: "Location" }).click();
  const hyderabad = page.getByRole("checkbox", { name: /Hyderabad/ });
  assert.equal(await hyderabad.isChecked(), false);
  await hyderabad.click();
  await page.waitForURL(url => url.searchParams.get("city") === "hyderabad");
  await page.getByRole("status").filter({ hasText: "4 of 34 events" }).waitFor();
  assert.equal(await hyderabad.isChecked(), true);
  assert.equal(await participation.isChecked(), true);
  await page.getByLabel("Sort by").selectOption("az");
  await page.waitForURL(url => url.searchParams.get("sort") === "az");
  const first = page.locator(".event-card-link").first();
  const focusId = await first.getAttribute("id");
  await first.focus();
  await page.waitForFunction(id => document.activeElement?.id === id, focusId);
  const query = new URL(page.url()).search;
  await first.press("Enter");
  await heading(page).waitFor();
  await page.getByRole("navigation", { name: "On this page" }).getByRole("link").first().press("Enter");
  await page.waitForFunction(() => location.hash && document.activeElement?.id === location.hash.slice(1));
  await page.reload();
  await page.waitForFunction(() => document.activeElement?.id === location.hash.slice(1));
  await page.getByRole("link", { name: "Back to Explore All Events" }).click();
  await page.waitForFunction(id => document.activeElement?.id === id, focusId);
  assert.equal(new URL(page.url()).search, query);
  await page.getByRole("button", { name: /Remove Location filter Hyderabad/ }).click();
  await page.getByRole("status").filter({ hasText: "5 of 34 events" }).waitFor();
  await goto(page, root, "events?organizer=codex-community-events&city=hyderabad");
  await page.getByRole("status").filter({ hasText: "1 of 34 events" }).waitFor();
  await page.getByRole("link", { name: "Codex Community Meetup, Hyderabad", exact: true }).click();
  await page.getByRole("link", { name: "OpenAI Codex Community Hackathon, Bengaluru", exact: true }).waitFor();
  await goto(page, root, "event/lyzr-agentathon-2026");
  await page.getByRole("link", { name: /Farmer OS case study/ }).click();
  await heading(page).filter({ hasText: "Farmer OS" }).waitFor();
  await page.getByRole("link", { name: "Lyzr Agentathon 2026", exact: true }).click();
  await heading(page).filter({ hasText: "Lyzr Agentathon 2026" }).waitFor();
  assert.equal(await page.getByRole("link", { name: "My LinkedIn recap" }).count(), 1);
  await goto(page, root, "event/ai-for-good-hyderabad-2026");
  await page.getByRole("link", { name: "My Hemolytics article on Medium" }).waitFor();
  await page.getByRole("link", { name: "HackCulture’s event recap" }).waitFor();
  await page.getByRole("heading", { name: "From my build retrospective" }).waitFor();
  await goto(page, root, "experience/challenge-participation");
  await page.getByRole("link", { name: "Explore competitions and builds" }).click();
  await page.getByRole("status").filter({ hasText: "24 of 34 events" }).waitFor();
  assert.deepEqual(errors, []);
  await context.close();
}

async function checkRoutes(browser, base) {
  const context = await returningContext(browser, { reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await goto(page, base, "events");
  await page.getByRole("status").filter({ hasText: "34 of 34 events" }).waitFor();
  const entries = await page.locator(".event-card-link").evaluateAll(items =>
    items.map(item => ({ url: item.href, title: item.textContent.trim() })));
  assert.equal(entries.length, 34);
  for (const { url, title } of entries) {
    assert.ok((await page.goto(url, { waitUntil: "domcontentloaded" }))?.ok(), url);
    await page.getByRole("heading", { level: 1, name: title, exact: true }).waitFor();
    await page.locator(".project-study-section").first().waitFor();
    assert.ok(await page.locator(".project-study-section").count() >= 2, url);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { level: 1, name: title, exact: true }).waitFor();
    await page.locator(".project-study-section").first().waitFor();
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    assert.ok(canonical?.endsWith("/event/" + new URL(url).pathname.split("/").at(-1)), url);
    assert.equal(await page.locator("article.reading-page img").count(), 0);
  }
  await goto(page, base, "event/missing-example");
  await heading(page).filter({ hasText: "Event not found" }).waitFor();
  assert.deepEqual(errors, []);
  await context.close();
  console.log("Direct load, refresh and canonicals passed for 34 event pages at " + base.pathname);
}

async function checkVisual(browser, widths) {
  for (const width of widths) for (const theme of ["light", "dark"]) {
    const context = await returningContext(browser, { viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await context.addInitScript(theme => localStorage.setItem("kaushik:appearance", theme), theme);
    const page = await context.newPage();
    for (const [path, name, scope] of [
      ["#community", "homepage", "#community"],
      ["events", "archive", ".event-archive"],
      ["event/cccl-blr6-securing-ai-agents", "article", ".reading-page"],
    ]) {
      await goto(page, root, path);
      await page.locator(scope).waitFor();
      await page.locator('html[data-theme="' + theme + '"]').waitFor();
      if (name === "article") await page.getByRole("navigation", { name: "On this page" }).waitFor();
      if (name === "archive") await page.locator(".project-filters > summary").click();
      await layout(page);
      if (width === 1440 || width === 390) {
        const result = await new AxeBuilder({ page }).include(scope)
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        assert.deepEqual(result.violations.map(item => [item.id, item.nodes.map(node => node.target)]), [], name + " " + width + " " + theme);
        await screenshot(page, browser.browserType().name() + "-" + name + "-" + width + "-" + theme);
      }
    }
    await context.close();
  }
}

const chrome = await chromium.launch({ channel: "chrome" });
try {
  await checkInteraction(chrome);
  await Promise.all([checkRoutes(chrome, root), checkRoutes(chrome, pages)]);
  await checkVisual(chrome, [1440, 1024, 768, 390, 320]);
  console.log("Chromium event discovery, archive restoration, five widths, both appearances and scoped axe checks passed.");
} finally {
  await chrome.close();
}
if (existsSync(webkit.executablePath())) {
  const safari = await webkit.launch();
  try {
    await checkVisual(safari, [390, 320]);
    console.log("WebKit mobile layouts and scoped axe checks passed.");
  } finally {
    await safari.close();
  }
} else {
  console.log("WebKit unavailable.");
}
