import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fetchLatestSignalEdition, latestSignalEditionUrl, parseLatestSignalEdition,
  SIGNAL_DAILY_LATEST_URL,
} from "../src/data/signalDailyLatest.ts";

const edition = {
  title: "Synthetic public briefing", topic: "AI", intro: "Fictional browser-independent test.",
  published_at: "2026-12-31T06:00:00+00:00", slug: "synthetic-public-briefing",
};
const summary = { schema_version: 1, edition };
const json = value => new Response(JSON.stringify(value), { headers: { "Content-Type": "application/json; charset=utf-8" } });

test("latest public summary accepts the exact versioned fields and empty catalog", () => {
  assert.equal(parseLatestSignalEdition({ schema_version: 1, edition: null }), null);
  assert.deepEqual(parseLatestSignalEdition(summary), edition);
  assert.equal(latestSignalEditionUrl(edition), "https://yellankikaushik.github.io/AI-el-bolet-n/issue/synthetic-public-briefing/");
});

test("latest public summary rejects malformed, private, or unsafe records", () => {
  for (const value of [
    null, [], { ...summary, schema_version: 2 }, { ...summary, private: true },
    { ...summary, edition: { ...edition, url: "https://untrusted.example" } },
    { ...summary, edition: { ...edition, slug: "../admin" } },
    { ...summary, edition: { ...edition, slug: "https://untrusted.example" } },
    { ...summary, edition: { ...edition, published_at: "not a date" } },
    { ...summary, edition: { ...edition, intro: "x".repeat(5001) } },
    { ...summary, edition: { ...edition, topic: "fake" } },
  ]) assert.throws(() => parseLatestSignalEdition(value), Error);
});

test("fetches the fixed public endpoint without credentials or referrer", async () => {
  const controller = new AbortController();
  const result = await fetchLatestSignalEdition(controller.signal, async (url, options) => {
    assert.equal(url, SIGNAL_DAILY_LATEST_URL);
    assert.equal(url, "https://yellankikaushik.github.io/AI-el-bolet-n/latest.json");
    assert.equal(options.signal, controller.signal);
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    assert.equal(options.redirect, "error");
    return json(summary);
  });
  assert.deepEqual(result, edition);
});

test("network, missing, non-JSON and oversized replies fail closed", async () => {
  const signal = new AbortController().signal;
  for (const request of [
    async () => { throw new Error("offline"); },
    async () => new Response("missing", { status: 404 }),
    async () => new Response("<html>unexpected</html>", { headers: { "content-type": "text/html" } }),
    async () => new Response("x".repeat(17000), { headers: { "content-type": "application/json" } }),
    async () => json({ schema_version: 2, edition }),
  ]) await assert.rejects(() => fetchLatestSignalEdition(signal, request), Error);
});
