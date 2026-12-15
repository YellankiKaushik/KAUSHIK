import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { transformWithEsbuild } from "vite";

const [analyticsSource, policySource, sitemap] = await Promise.all([
  readFile(new URL("../src/utils/analytics.ts", import.meta.url), "utf8"),
  readFile(new URL("../src/utils/analyticsPolicy.ts", import.meta.url), "utf8"),
  readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"),
]);
const fixtureId = "G-Z84Q92MKP1";
const consentKey = "kaushik:analytics-consent:v1";
const canary = "qa-visitor-private-esc400";

async function setup({ id = fixtureId, saved, base = "/", storageBlocked = false, reviewed = "true" } = {}) {
  const { code } = await transformWithEsbuild(
    "const sitemap = " + JSON.stringify(sitemap) + ";\n" + policySource.replace(/^import [^\n]*\n/, "") +
    analyticsSource.replace(/^import [^\n]*\n/, ""), "analytics.ts", {
      format: "cjs",
      define: {
        "import.meta.env.VITE_GA_MEASUREMENT_ID": JSON.stringify(id) ?? "undefined",
        "import.meta.env.VITE_GA_PRIVACY_REVIEWED": JSON.stringify(reviewed) ?? "undefined",
        "import.meta.env.VITE_CLARITY_PROJECT_ID": '"ab12cd34ef"',
        "import.meta.env.BASE_URL": JSON.stringify(base),
      },
    });
  const scripts = [];
  const handlers = new Map();
  const values = new Map(saved ? [[consentKey, saved]] : []);
  const cookies = [];
  const window = {
    location: new URL(`https://kaaush.vercel.app${base}?q=${canary}#details`),
    addEventListener: (type, callback) => handlers.set(type, callback),
    localStorage: {
      getItem(key) {
        if (storageBlocked) throw new Error("Storage blocked");
        return values.get(key);
      },
      setItem(key, value) {
        if (storageBlocked) throw new Error("Storage blocked");
        values.set(key, value);
      },
    },
  };
  const document = {
    referrer: `https://www.google.com/private/${canary}?q=${canary}#details`,
    createElement: () => ({}),
    getElementById: id => scripts.find(script => script.id === id),
    head: { appendChild: script => scripts.push(script) },
    querySelector: () => document.tourOpen ? {} : null,
    set cookie(value) { cookies.push(value); },
  };
  const module = { exports: {} };
  runInNewContext(code, { window, document, module, URL });
  const events = () => Array.from(window.dataLayer ?? [])
    .filter(command => command[0] === "event").map(command => JSON.parse(JSON.stringify(Array.from(command).slice(1))));
  return { analytics: module.exports, scripts, window, document, values, cookies, handlers, events };
}

test("missing, invalid and placeholder IDs stay off, including when Clarity has a valid ID", async () => {
  for (const id of [null, "", "  ", "G-XXXXXXXXXX", "G-0000000000", "G-1234567890", "GTM-12345", "G-Z84Q92MKP!", "G-1234"]) {
    const { analytics, scripts, events } = await setup({ id, saved: "allow" });
    assert.equal(analytics.clarityConfigured, true);
    analytics.initializeAnalytics();
    analytics.trackEvent("chatbot_opened");
    assert.equal(scripts.length, 0, id);
    assert.equal(events().length, 0, id);
  }
});

test("absent, false and malformed review flags keep the stream off and expire legacy cookies", async () => {
  for (const reviewed of [null, "false", "", "TRUE", " true", true]) {
    const { analytics, scripts, cookies, events } = await setup({ saved: "allow", reviewed });
    analytics.initializeAnalytics();
    analytics.trackPageView("/");
    assert.equal(analytics.analyticsConfigured, false, String(reviewed));
    assert.equal(scripts.length, 0);
    assert.deepEqual(events(), []);
    assert.ok(cookies.some(cookie => cookie.startsWith("_ga_Z84Q92MKP1=; Max-Age=0")));
  }
});

test("fresh and declined visits make no calls, then consent starts one sanitized page view", async () => {
  const { analytics, scripts, events, window, values } = await setup();
  analytics.initializeAnalytics();
  analytics.trackEvent("tour_offered");
  analytics.setAnalyticsConsent("off");
  analytics.trackPageView("/");
  assert.equal(values.get(consentKey), "off");
  assert.deepEqual(events(), []);
  assert.equal(scripts.length, 0);

  analytics.setAnalyticsConsent("allow");
  analytics.initializeAnalytics();
  analytics.setAnalyticsConsent("allow");
  analytics.trackPageView("/");
  assert.equal(values.get(consentKey), "allow");
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=" + fixtureId);
  assert.equal(scripts[0].referrerPolicy, "no-referrer");
  assert.equal(window["ga-disable-" + fixtureId], false);
  const consent = Array.from(window.dataLayer).filter(command => command[0] === "consent");
  assert.deepEqual(Array.from(consent, command => [command[1], command[2].analytics_storage,
    command[2].ad_storage, command[2].ad_user_data, command[2].ad_personalization]), [
    ["default", "denied", "denied", "denied", "denied"],
    ["update", "granted", "denied", "denied", "denied"],
  ]);
  const config = window.dataLayer.find(command => command[0] === "config")[2];
  assert.equal(config.send_page_view, false);
  assert.equal(config.allow_google_signals, false);
  assert.equal(config.allow_ad_personalization_signals, false);
  assert.equal(config.cookie_expires, 60 * 24 * 60 * 60);
  assert.equal(config.cookie_update, false);
  assert.equal(events().length, 1);
  assert.equal(events()[0][1].page_location, "https://kaaush.vercel.app/");
  assert.equal(events()[0][1].page_referrer, "https://www.google.com/");
  assert.doesNotMatch(JSON.stringify(window.dataLayer), new RegExp(canary));
});

test("known project routes work on GitHub Pages, visit queries and duplicate events are dropped", async () => {
  const { analytics, window, events } = await setup({ base: "/KAUSHIK/", saved: "allow" });
  analytics.initializeAnalytics();
  analytics.trackPageView(window.location.pathname);
  window.location = new URL(`https://kaaush.vercel.app/KAUSHIK/project/hazlo?q=${canary}`);
  analytics.trackPageView(window.location.pathname);
  analytics.trackPageView(window.location.pathname);
  analytics.trackEvent("project_outbound_click", { project_slug: "hazlo", destination: "github", project_title: canary });
  analytics.trackEvent("project_outbound_click", { project_slug: "hazlo", destination: "github" });
  analytics.trackEvent("chatbot_question_submitted", { question_source: "manual", question_category: canary, question: canary });
  analytics.trackEvent("scroll_depth", { percent: canary });
  analytics.trackEvent(canary, { question: canary });
  window.location = new URL(`https://kaaush.vercel.app/KAUSHIK/${canary}`);
  analytics.trackPageView(window.location.pathname);
  assert.deepEqual(events().map(([event]) => event), ["page_view", "page_view", "project_outbound_click", "chatbot_question_submitted", "scroll_depth", "page_view"]);
  assert.equal(events()[1][1].page_path, "/KAUSHIK/project/hazlo");
  assert.equal(events()[2][1].project_slug, "hazlo");
  assert.equal(events().at(-1)[1].page_path, "/not-found");
  assert.doesNotMatch(JSON.stringify(events()), new RegExp(canary));
});

test("tour previews never become page views and only explicit tour events pass while it is open", async () => {
  const { analytics, document, events } = await setup({ saved: "allow" });
  analytics.initializeAnalytics();
  analytics.trackPageView("/");
  document.tourOpen = true;
  analytics.trackPageView("/project/hazlo");
  analytics.trackEvent("challenge_detail_view");
  analytics.trackEvent("tour_step", { step: 8, direction: "forward" });
  assert.deepEqual(events().map(([name, params]) => [name, params.interaction_source]), [
    ["page_view", "organic"], ["tour_step", "walkthrough"],
  ]);
});

test("cross-tab or local withdrawal disables collection and expires stream cookies", async () => {
  const { analytics, scripts, window, values, cookies, handlers, events } = await setup({ saved: "allow" });
  analytics.initializeAnalytics();
  const firstEpoch = analytics.analyticsConsentEpoch();
  analytics.trackPageView("/");
  scripts[0].onload();
  analytics.setAnalyticsConsent("off");
  assert.equal(analytics.analyticsConsentEpoch(), undefined);
  analytics.trackEvent("chatbot_opened");
  assert.equal(values.get(consentKey), "off");
  assert.equal(window["ga-disable-" + fixtureId], true);
  assert.ok(cookies.some(cookie => cookie.startsWith("kaushik_ga_Z84Q92MKP1=; Max-Age=0")));
  assert.equal(events().length, 1);
  analytics.setAnalyticsConsent("allow");
  assert.notEqual(analytics.analyticsConsentEpoch(), firstEpoch);
  assert.equal(scripts.length, 1);
  values.delete(consentKey);
  handlers.get("storage")({ key: null });
  assert.equal(analytics.getAnalyticsConsent(), "unset");
  assert.equal(window["ga-disable-" + fixtureId], true);
});

test("withdrawal during tag load drops queued events and a blocked tag fails quietly", async () => {
  const { analytics, scripts, events, window } = await setup({ saved: "allow" });
  analytics.initializeAnalytics();
  analytics.trackPageView("/");
  assert.equal(events().length, 1);
  analytics.setAnalyticsConsent("off");
  assert.equal(events().length, 0);
  analytics.setAnalyticsConsent("allow");
  assert.ok(window.dataLayer.some(command => command[0] === "js"));
  scripts[0].onerror();
  analytics.trackEvent("chatbot_opened");
  assert.equal(events().length, 0);
  assert.equal(scripts.length, 1);
});

test("storage errors leave consent off by default and the in-tab choice works", async () => {
  const { analytics, scripts, events } = await setup({ storageBlocked: true });
  analytics.initializeAnalytics();
  assert.equal(analytics.getAnalyticsConsent(), "unset");
  assert.equal(scripts.length, 0);
  analytics.setAnalyticsConsent("allow");
  analytics.trackPageView("/");
  assert.equal(events().length, 1);
  analytics.setAnalyticsConsent("off");
  assert.equal(events().length, 0);
});
