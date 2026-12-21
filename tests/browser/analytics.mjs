import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";
import { returningContext } from "./returning-visitor.mjs";

// Run against a build with the fake GA stream, review flag and Buttondown
// username set. This test intercepts both analytics providers.
const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN
  ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium } = requireTool("playwright");
const root = new URL(process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(root.hostname), "Analytics fixture must use a local preview");
const fixtureId = "G-Z84Q92MKP1";
const canary = "qa-sensitive-q888";
const mockTag = `
  const queue = window.dataLayer;
  const replay = command => {
    if (command[0] !== "event" || window["ga-disable-${fixtureId}"]) return;
    fetch("https://www.google-analytics.com/g/collect", {
      method: "POST", body: JSON.stringify(Array.from(command).slice(1)), keepalive: true,
    }).catch(() => {});
  };
  for (const command of queue) replay(command);
  const append = queue.push.bind(queue);
  queue.push = command => { replay(command); return append(command); };
  document.cookie = "kaushik_ga=test; Path=/; SameSite=Lax";
`;
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [width, appearance] of [[1440, "light"], [390, "dark"]]) {
    const context = await returningContext(browser, { viewport: { width, height: 900 }, hasTouch: width < 600, reducedMotion: "reduce", serviceWorkers: "block" });
    try {
      await context.addInitScript(theme => localStorage.setItem("kaushik:appearance", theme), appearance);
      // Register first so the more specific synthetic routes below take precedence.
      await context.route("**/*", route => new URL(route.request().url()).origin === root.origin ? route.continue() : route.abort());
      const calls = [];
      const events = [];
      let blocked = false;
      await context.route(/^https:\/\/www\.googletagmanager\.com\//, route => {
        calls.push(route.request().url());
        assert.equal(new URL(route.request().url()).searchParams.get("id"), fixtureId);
        return blocked ? route.abort("blockedbyclient") : route.fulfill({ contentType: "application/javascript", body: mockTag });
      });
      await context.route(/^https:\/\/www\.google-analytics\.com\//, route => {
        calls.push(route.request().url() + (route.request().postData() ?? ""));
        events.push(JSON.parse(route.request().postData()));
        return route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": root.origin } });
      });
      await context.route(/clarity\.ms/, route => {
        calls.push(route.request().url());
        return route.abort();
      });
      const inference = [];
      const page = await context.newPage();
      page.on("request", request => {
        if (/openrouter|\/api\/portfolio-chat/.test(request.url())) inference.push(request.url());
      });
      const occurrences = name => events.filter(([event]) => event === name).length;
      const footer = page.getByRole("button", { name: "Privacy settings" });
      const settings = page.getByRole("dialog", { name: "Privacy settings" });
      const done = settings.getByRole("button", { name: "Done" });
      await page.goto(new URL(`?q=${canary}&token=${canary}#${canary}`, root).href, {
        referer: `https://www.google.com/private/${canary}?q=${canary}`,
      });
      await page.locator(".chat-trigger").click();
      await page.getByRole("button", { name: "Close chat panel" }).click();
      assert.equal(calls.length, 0);
      assert.equal((await context.cookies()).some(cookie => /^(kaushik_)?_?ga(?:_|$)/.test(cookie.name)), false);
      await page.reload();
      await footer.waitFor();
      assert.equal(calls.length, 0);
      await footer.click();
      await settings.getByRole("button", { name: "Keep analytics off" }).click();
      await done.press("Enter");
      assert.equal(await footer.evaluate(node => node === document.activeElement), true);
      await page.reload();
      assert.equal(calls.length, 0);

      let releaseAnswer;
      const waitForConsent = new Promise(resolve => { releaseAnswer = resolve; });
      const answerChunk = /\/assets\/portfolioChatbotEngine-[^/]+\.js$/;
      await page.route(answerChunk, async route => {
        await waitForConsent;
        return route.fallback();
      });
      await page.locator(".chat-trigger").click();
      const delayedPrompt = page.locator(".chat-widget textarea");
      await delayedPrompt.fill(`Tell me about Hazlo and ${canary}`);
      await delayedPrompt.press("Enter");
      await footer.click();
      await Promise.all([
        page.waitForResponse("https://www.google-analytics.com/g/collect"),
        settings.getByRole("button", { name: "Allow analytics" }).click(),
      ]);
      await done.click();
      releaseAnswer();
      await page.waitForFunction(() => document.querySelector(".chat-widget textarea")?.value === "");
      await page.getByRole("button", { name: "Close chat panel" }).click();
      assert.equal(occurrences("chatbot_question_submitted"), 0);
      assert.equal(occurrences("chatbot_answer_returned"), 0);
      assert.equal(occurrences("page_view"), 1);
      assert.equal(events.find(([event]) => event === "page_view")[1].page_location, root.href);
      assert.equal(occurrences("chatbot_opened"), 0);
      assert.deepEqual(await page.evaluate(() => window.dataLayer
        .filter(command => command[0] === "consent")
        .map(command => [command[1], command[2].analytics_storage, command[2].ad_storage,
          command[2].ad_user_data, command[2].ad_personalization])), [
        ["default", "denied", "denied", "denied", "denied"],
        ["update", "granted", "denied", "denied", "denied"],
      ]);

      const replay = page.getByRole("button", { name: "Replay portfolio tour" });
      await replay.click();
      const tour = page.getByRole("dialog", { name: /Step 1 of 18/ });
      await tour.getByRole("button", { name: "Start tour" }).click();
      for (let i = 0; i < 7; i++) await page.getByRole("button", { name: "Next", exact: true }).click();
      await page.locator("#portfolio-tour-preview h1").waitFor();
      await page.getByRole("button", { name: "Skip tour" }).click();
      assert.equal(occurrences("page_view"), 1);
      assert.equal(occurrences("tour_replayed"), 1);
      assert.equal(events.find(([event]) => event === "tour_step")[1].interaction_source, "walkthrough");

      await page.locator(".site-footer").getByRole("link", { name: "Engineering Projects" }).click();
      await page.getByRole("heading", { name: "All Projects" }).waitFor();
      const search = page.getByRole("searchbox", { name: "Search projects" });
      await Promise.all([
        page.waitForResponse(response => response.request().postData()?.includes("project_archive_search")),
        search.fill(canary),
      ]);
      assert.equal(occurrences("page_view"), 2);
      assert.equal(occurrences("project_archive_search"), 1);
      assert.equal(events.filter(([event]) => event === "page_view").at(-1)[1].page_referrer, root.href);

      const launcher = page.locator(".chat-trigger");
      await launcher.click();
      const prompt = page.locator(".chat-widget textarea");
      await prompt.fill(`Tell me about Hazlo and ${canary}`);
      await Promise.all([
        page.waitForResponse(response => response.request().postData()?.includes("chatbot_answer_returned")),
        prompt.press("Enter"),
      ]);
      await page.getByRole("button", { name: "Close chat panel" }).click();
      // The public navigation now leaves the portfolio. Exercise the retained
      // local legacy subscription fixture directly, without contacting the public reader.
      await Promise.all([
        page.waitForResponse(response => response.request().postData()?.includes('"page_view"')),
        page.goto(new URL("newsletter", root).href),
      ]);
      const email = page.getByLabel("Email address", { exact: true });
      await email.fill(`${canary}@example.test`);
      assert.equal(await email.getAttribute("type"), "email");
      await Promise.all([
        page.waitForResponse(response => response.request().postData()?.includes('"action":"subscribe"')),
        email.evaluate(node => {
          node.form.addEventListener("submit", event => event.preventDefault(), { once: true });
          node.form.requestSubmit();
        }),
      ]);
      assert.equal(occurrences("page_view"), 3);
      await Promise.all([
        page.waitForResponse(response => response.request().postData()?.includes('"page_view"')),
        page.goBack(),
      ]);
      assert.equal(occurrences("page_view"), 4);
      assert.equal(events.filter(([event]) => event === "page_view").at(-1)[1].page_location, new URL("projects", root).href);
      assert.equal(calls.some(call => /clarity|qa-sensitive-q888/.test(call)), false);
      assert.deepEqual(inference, []);

      const secondTab = await context.newPage();
      const firstTabViews = occurrences("page_view");
      await Promise.all([
        secondTab.waitForResponse(response => response.request().postData()?.includes('"page_view"')),
        secondTab.goto(new URL(`#writing`, root).href, { referer: `https://www.google.com/private/${canary}?q=${canary}` }),
      ]);
      await secondTab.waitForURL(new URL("writing", root).href);
      await secondTab.getByRole("heading", { name: "Writing", level: 1 }).waitFor();
      const prev = events.filter(([event]) => event === "page_view").slice(firstTabViews);
      assert.deepEqual(prev.map(([, params]) => [params.page_location, params.page_referrer]), [
        [new URL("writing", root).href, "https://www.google.com/"],
      ]);
      await footer.click();
      await settings.getByRole("button", { name: "Turn off analytics" }).click();
      await secondTab.waitForFunction(id => window[`ga-disable-${id}`] === true, fixtureId);
      assert.equal((await context.cookies()).some(cookie => cookie.name === "kaushik_ga"), false);
      await done.click();
      const previous = calls.length;
      await secondTab.getByRole("switch", { name: "Dark mode" }).click();
      await page.getByRole("switch", { name: "Dark mode" }).click();
      await page.reload();
      await page.getByRole("heading", { name: "All Projects", level: 1 }).waitFor();
      assert.equal(calls.length, previous);
      assert.equal(await page.locator("#ga4-gtag-script").count(), 0);
      await secondTab.close();

      blocked = true;
      await footer.click();
      await settings.getByRole("button", { name: "Allow analytics" }).click();
      await done.click();
      await page.locator(".site-footer").getByRole("link", { name: "Technical Writing", exact: true }).click();
      await page.getByRole("heading", { name: "Technical Writing and Reflections", exact: true, level: 1 }).waitFor();
      assert.equal(calls.length, previous + 1);
      assert.equal(await page.evaluate(() => window.dataLayer.length), 0);
      console.log(`Analytics privacy and consent passed in Chromium at ${width}px, ${appearance}.`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
