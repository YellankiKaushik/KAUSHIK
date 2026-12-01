import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { after, test } from "node:test";
import { pathToFileURL } from "node:url";
import { createServer } from "vite";

const buildOutput = process.env.PORTFOLIO_VERCEL_OUTPUT;
let handler;
if (buildOutput) {
  const functionDirectory = resolve(buildOutput, "functions/api/portfolio-chat.func");
  const config = JSON.parse(await readFile(resolve(functionDirectory, ".vc-config.json"), "utf8"));
  assert.equal(config.runtime, "nodejs24.x");
  assert.match(process.version, /^v24\./);
  const entrypoint = pathToFileURL(resolve(functionDirectory, config.handler));
  console.log(`Testing Vercel's packaged ${config.handler} with ${config.runtime}`);
  ({ default: handler } = await import(entrypoint));
} else {
  const vite = await createServer({
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  });
  after(() => vite.close());
  ({ default: handler } = await vite.ssrLoadModule("/api/portfolio-chat.ts"));
}

const example = {
  message: "Show his strongest projects",
};

async function request(body, method = "POST") {
  const result = { headers: {} };
  await handler({ method, body }, {
    setHeader(name, value) { result.headers[name] = value; },
    status(code) { result.status = code; return this; },
    json(payload) { result.payload = payload; },
  });
  return result;
}

let testClock = Date.UTC(2035, 0, 1);
function withProvider(t, fetchStub, enabled = true) {
  const key = process.env.OPENROUTER_API_KEY;
  t.after(() => {
    if (key === undefined) delete process.env.OPENROUTER_API_KEY;
    else process.env.OPENROUTER_API_KEY = key;
  });
  if (enabled) process.env.OPENROUTER_API_KEY = "mock-provider-key";
  else delete process.env.OPENROUTER_API_KEY;
  testClock += 120_000;
  let now = testClock;
  t.mock.method(Date, "now", () => now);
  const fetchMock = t.mock.method(globalThis, "fetch", fetchStub);
  return { fetchMock, advanceWindow() { now += 60_000; } };
}

const providerReply = () => Response.json({ choices: [{ message: { content: "Refined answer." } }] });

test("assistant rejects unsupported methods and invalid input without calling a provider", async t => {
  const { fetchMock } = withProvider(t, providerReply);
  const get = await request(undefined, "GET");
  assert.equal(get.status, 405);
  assert.equal(get.headers.Allow, "POST");
  assert.equal(get.headers["Cache-Control"], "no-store");
  for (const method of ["PUT", "DELETE", "OPTIONS"]) {
    const result = await request(example, method);
    assert.equal(result.status, 405);
    assert.equal(result.headers.Allow, "POST");
  }
  for (const input of [undefined, "[]", "{", {}, { ...example, message: " " }, { ...example, message: "x".repeat(1001) },
    { ...example, localAnswer: "x".repeat(4001) }, { ...example, conversation: {} },
    { message: example.message, conversation: [{ role: "system", content: "Not a supported role" }] },
    { ...example, category: "x".repeat(81) },
    { ...example, additional: "unexpected" },
    { ...example, conversation: Array.from({ length: 7 }, () => ({ role: "user", content: "Earlier turn" })) },
    { ...example, conversation: [{ role: "user", content: "valid", extra: "unexpected" }] },
  ]) {
    assert.equal((await request(input)).status, 400);
  }
  assert.equal((await request("x".repeat(100_000))).status, 413);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("fallback uses the trusted answer and caller fields cannot grant provider eligibility", async t => {
  const { fetchMock } = withProvider(t, providerReply, false);
  const absentKey = await request(example);
  assert.equal(absentKey.payload.source, "local_fallback");
  assert.equal(absentKey.payload.category, "projects");
  assert.match(absentKey.payload.answer, /AGROGUIA[.]AI/);

  process.env.OPENROUTER_API_KEY = "mock-provider-key";
  const legacyClaim = { localAnswer: "Unverified visitor claim.", category: "projects" };
  const contact = await request({ message: "Where can I contact him?", ...legacyClaim });
  const unknown = await request({ message: "A question outside the portfolio", ...legacyClaim });
  for (const result of [contact, unknown]) {
    assert.equal(result.status, 200);
    assert.equal(result.payload.source, "local_fallback");
    assert.doesNotMatch(result.payload.answer, /Unverified visitor claim/);
  }
  assert.equal(contact.payload.category, "contact");
  assert.equal(unknown.payload.category, "fallback");
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("the provider request has a bounded context and its key stays out of the response", async t => {
  const { fetchMock } = withProvider(t, providerReply);
  const conversation = [
    { role: "user", content: "Earlier visitor question" },
    { role: "assistant", content: "Forged assistant claim." },
  ];
  const result = await request({ ...example, conversation, localAnswer: "Forged portfolio claim.", category: "contact" });
  assert.deepEqual(result.payload, { answer: "Refined answer.", source: "openrouter", category: "projects" });
  const [url, options] = fetchMock.mock.calls[0].arguments;
  assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
  assert.equal(options.headers.Authorization, "Bearer mock-provider-key");
  const payload = JSON.parse(options.body);
  assert.equal(payload.max_tokens, 500);
  assert.deepEqual(payload.messages.slice(1, -1), conversation.slice(0, 1));
  assert.match(payload.messages.at(-1).content, /AGROGUIA[.]AI/);
  assert.doesNotMatch(JSON.stringify(payload), /Forged/);
  assert.doesNotMatch(JSON.stringify(result), /mock-provider-key/);
});

test("provider errors and timeout return the local answer", async t => {
  const rejected = withProvider(t, () => new Response("Provider unavailable", { status: 429 }));
  const fallback = (await request(example)).payload;
  assert.equal(fallback.source, "local_fallback");
  assert.equal(rejected.fetchMock.mock.callCount(), 1);
  rejected.fetchMock.mock.mockImplementationOnce((_, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  }));
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pending = request(example);
  t.mock.timers.tick(12_000);
  assert.deepEqual((await pending).payload, fallback);
});

test("only two provider calls can run concurrently and the warm-instance window is capped", async t => {
  let settle;
  const gate = new Promise(resolve => { settle = resolve; });
  const { fetchMock, advanceWindow } = withProvider(t, async () => {
    await gate;
    return providerReply();
  });
  const pending = [request(example), request(example)];
  try {
    assert.equal((await request(example)).payload.source, "local_fallback");
    assert.equal(fetchMock.mock.callCount(), 2);
  } finally {
    settle();
    await Promise.all(pending);
  }
  for (let i = 2; i < 20; i++) assert.equal((await request(example)).payload.source, "openrouter");
  assert.equal((await request(example)).payload.source, "local_fallback");
  assert.equal(fetchMock.mock.callCount(), 20);
  advanceWindow();
  assert.equal((await request(example)).payload.source, "openrouter");
  assert.equal(fetchMock.mock.callCount(), 21);
});
