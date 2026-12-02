import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { transformWithEsbuild } from "vite";

const source = await readFile(new URL("../src/utils/analytics.ts", import.meta.url), "utf8");

async function setup(id, existingTag) {
  const { code } = await transformWithEsbuild(source, "analytics.ts", {
    format: "cjs",
    define: {
      "import.meta.env.VITE_GA_MEASUREMENT_ID": id === undefined ? "undefined" : JSON.stringify(id),
      "import.meta.env.DEV": "false",
    },
  });
  const scripts = [];
  let load;
  const window = {
    location: new URL("https://kaaush.vercel.app/?visitor=fixture#details"), gtag: existingTag,
    addEventListener: (type, callback) => { if (type === "load") load = callback; },
  };
  const document = {
    title: "Portfolio",
    referrer: "https://example.com/referral?visitor=fixture#details",
    createElement: () => ({}),
    getElementById: id => scripts.find(script => script.id === id),
    head: { appendChild: script => scripts.push(script) },
  };
  const module = { exports: {} };
  runInNewContext(code, { window, document, module, URL, console });
  return { analytics: module.exports, scripts, window, finishLoading: () => load?.() };
}

test("missing, invalid and placeholder IDs do not load a tag or dispatch any events", async () => {
  for (const id of [undefined, "", "  ", "G-XXXXXXXXXX", "G-0000000000", "G-1234567890", "GTM-12345", "G-Z84Q92MKP!", "G-1234"]) {
    const events = [];
    const { analytics, scripts, window } = await setup(id, (...event) => events.push(event));
    analytics.initializeAnalytics();
    analytics.trackEvent("test");
    analytics.trackPageView("/projects");
    assert.equal(scripts.length, 0, id);
    assert.equal(events.length, 0, id);
    assert.equal(window.dataLayer, undefined, id);
  }
});

test("a structurally valid fixture ID loads once and queues explicit page views and existing events", async () => {
  const { analytics, scripts, window, finishLoading } = await setup(" G-Z84Q92MKP1 ");
  analytics.initializeAnalytics();
  analytics.initializeAnalytics();
  analytics.trackPageView("/projects?visitor=fixture#details", "All Projects");
  window.location = new URL("https://kaaush.vercel.app/project/hazlo?visitor=fixture#details");
  analytics.trackEvent("project_open", { slug: "hazlo" });
  assert.equal(scripts.length, 0);
  finishLoading();
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=G-Z84Q92MKP1");
  const commands = Array.from(window.dataLayer, command => Array.from(command));
  assert.deepEqual(commands.map(command => command[0]), ["js", "config", "event", "event"]);
  assert.equal(commands[1][2].send_page_view, false);
  assert.equal(commands[1][2].page_location, "https://kaaush.vercel.app/");
  assert.equal(commands[2][1], "page_view");
  assert.equal(commands[2][2].page_location, "https://kaaush.vercel.app/projects");
  assert.equal(commands[3][1], "project_open");
  assert.equal(commands[3][2].slug, "hazlo");
  assert.equal(commands[3][2].page_location, "https://kaaush.vercel.app/project/hazlo");
  for (const command of commands.slice(1)) assert.equal(command[2].page_referrer, "https://example.com/referral");
  assert.doesNotMatch(JSON.stringify(commands), /visitor=fixture|#details/);
});

test("a tag failure cannot interrupt app startup, navigation or activation", async () => {
  const { analytics } = await setup("G-Z84Q92MKP1", () => { throw new Error("Tag unavailable"); });
  assert.doesNotThrow(() => analytics.initializeAnalytics());
  assert.doesNotThrow(() => analytics.trackEvent("activate"));
  assert.doesNotThrow(() => analytics.trackPageView("/projects"));
});
