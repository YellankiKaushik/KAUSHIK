import { returningContext } from "./returning-visitor.mjs";
import assert from "node:assert/strict";
import { build } from "vite";

const edition = {
  id: "qa-appearance", version: 1, slug: "qa-appearance", title: "QA appearance edition",
  topic: "QA topic", intro: "An isolated browser test fixture.", closing: "End of fixture.", publishedAt: "2026-11-01",
  items: [{
    headline: "QA fixture story", summary: "Fixture story copy.", why: "Fixture context.",
    source: "QA source", url: "https://example.com/source", published_at: "2026-10-31",
  }],
};

export async function checkSignalFixture(browser, root, checkA11y) {
  // The isolated, in-memory build exercises the published path without modifying the production catalog.
  const output = await build({
    base: root.pathname,
    logLevel: "error",
    build: { write: false },
    define: {
      "import.meta.env.VITE_BUTTONDOWN_USERNAME": '"portfolio-qa-fixture"',
      "import.meta.env.VITE_GA_MEASUREMENT_ID": '""',
    },
    plugins: [{
      name: "qa-signal-appearance",
      enforce: "pre",
      load(id) {
        if (id.replaceAll("\\", "/").endsWith("/src/data/newsletters.json")) return JSON.stringify([edition]);
      },
      transform(code, id) {
        if (id.replaceAll("\\", "/").endsWith("/src/main.tsx")) {
          return code + '\nimport { toast } from "sonner";\nwindow.themeQaToast = () => toast("Appearance fixture", { duration: Infinity, action: { label: "Acknowledge", onClick() {} } });';
        }
      },
    }],
  });
  const files = new Map(output.output.map(file => [file.fileName, file.type === "asset" ? file.source : file.code]));
  const context = await returningContext(browser, { viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" });
  try {
    await context.addInitScript(() => localStorage.setItem("kaushik:appearance", "light"));
    await context.route(url => url.origin === root.origin, route => {
      const url = new URL(route.request().url());
      const path = url.pathname.slice(root.pathname.length);
      if (route.request().resourceType() === "document") {
        return route.fulfill({ contentType: "text/html", body: files.get("index.html") });
      }
      const contents = files.get(path);
      if (!contents) return route.fallback();
      const body = typeof contents === "string" ? contents : Buffer.from(contents);
      const contentType = path.endsWith(".js") ? "text/javascript" : path.endsWith(".css") ? "text/css" : "font/woff2";
      return route.fulfill({ contentType, body });
    });
    await context.route("https://yellankikaushik.github.io/AI-el-bolet-n/latest.json", route => route.fulfill({
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify({ schema_version: 1, edition: {
        title: "Synthetic latest public edition", topic: "AI", intro: "Fictional public summary.",
        published_at: "2026-12-31T06:00:00+00:00", slug: "synthetic-latest-public-edition",
      } }),
    }));
    const page = await context.newPage();
    await page.goto(new URL("newsletter", root).href);
    const latest = page.getByRole("region", { name: "Latest public edition" });
    const latestLink = latest.getByRole("link", { name: "Synthetic latest public edition" });
    await latestLink.waitFor();
    assert.equal(await latestLink.getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/issue/synthetic-latest-public-edition/");
    const search = page.getByRole("searchbox", { name: "Search editions" });
    const topic = page.getByRole("combobox", { name: "Topic" });
    const email = page.getByRole("textbox", { name: "Email address" });
    const editionLink = page.getByRole("link", { name: edition.title });
    await editionLink.waitFor();
    await checkA11y(page, "light newsletter fixture");
    await search.fill("appearance");
    await topic.selectOption(edition.topic);
    await email.fill("qa@example.com");
    await page.evaluate(() => { window.themeQaToast(); });
    const toaster = page.locator("[data-sonner-toaster]");
    await toaster.and(page.locator('[data-theme="light"]')).waitFor({ state: "attached" });
    await toaster.getByText("Appearance fixture", { exact: true }).waitFor();
    await page.getByRole("switch", { name: "Dark mode" }).click();
    await page.locator('html[data-theme="dark"]').waitFor();
    await toaster.and(page.locator('[data-theme="dark"]')).waitFor({ state: "attached" });
    await toaster.getByRole("button", { name: "Acknowledge" }).click();
    await toaster.waitFor({ state: "detached" });
    assert.equal(await search.inputValue(), "appearance");
    assert.equal(await topic.inputValue(), edition.topic);
    assert.equal(await email.inputValue(), "qa@example.com");
    assert.equal(await email.evaluate(node => getComputedStyle(node).backgroundColor), "rgb(16, 16, 16)");
    await checkA11y(page, "dark newsletter fixture");
    await editionLink.click();
    await page.getByRole("heading", { name: edition.title, level: 1 }).waitFor();
    await page.getByText("Fixture context.", { exact: false }).waitFor();
    assert.equal(await page.getByRole("link", { name: "Source: QA source" }).getAttribute("href"), edition.items[0].url);
    await checkA11y(page, "dark newsletter reading");
    await page.getByRole("switch", { name: "Dark mode" }).click();
    await page.locator('html[data-theme="light"]').waitFor();
    await checkA11y(page, "light newsletter reading");
  } finally {
    await context.close();
  }
}
