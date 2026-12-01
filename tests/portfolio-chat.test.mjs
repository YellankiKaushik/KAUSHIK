import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const buildOutput = process.env.PORTFOLIO_VERCEL_OUTPUT;
let entrypoint = new URL("../api/portfolio-chat.ts", import.meta.url);
if (buildOutput) {
  const functionDirectory = resolve(buildOutput, "functions/api/portfolio-chat.func");
  const config = JSON.parse(await readFile(resolve(functionDirectory, ".vc-config.json"), "utf8"));
  assert.equal(config.runtime, "nodejs24.x");
  assert.match(process.version, /^v24\./);
  entrypoint = pathToFileURL(resolve(functionDirectory, config.handler));
  console.log(`Testing Vercel's packaged ${config.handler} with ${config.runtime}`);
}
const { default: handler } = await import(entrypoint);

const example = {
  message: "What does Kaushik build?",
  localAnswer: "Kaushik builds AI systems and full-stack applications.",
  category: "projects",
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
  ]) {
    assert.equal((await request(input)).status, 400);
  }
  assert.equal((await request("x".repeat(100_000))).status, 413);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("local fallback works without a key and an unknown category uses no provider", async t => {
  const { fetchMock } = withProvider(t, providerReply, false);
  const absentKey = await request(example);
  assert.deepEqual(absentKey.payload, { answer: example.localAnswer, source: "local_fallback", category: "projects" });

  process.env.OPENROUTER_API_KEY = "mock-provider-key";
  const contact = await request({ ...example, category: "contact" });
  const unknown = await request({ ...example, category: "unknown" });
  const absentAnswer = await request({ message: example.message });
  for (const result of [contact, unknown, absentAnswer]) {
    assert.equal(result.status, 200);
    assert.equal(result.payload.source, "local_fallback");
  }
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("the provider request has a bounded context and its key stays out of the response", async t => {
  const { fetchMock } = withProvider(t, providerReply);
  const conversation = Array.from({ length: 8 }, (_, i) => ({ role: "user", content: `Turn ${i}` }));
  const result = await request({ ...example, conversation });
  assert.deepEqual(result.payload, { answer: "Refined answer.", source: "openrouter", category: "projects" });
  const [url, options] = fetchMock.mock.calls[0].arguments;
  assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
  assert.equal(options.headers.Authorization, "Bearer mock-provider-key");
  const payload = JSON.parse(options.body);
  assert.equal(payload.max_tokens, 500);
  assert.deepEqual(payload.messages.slice(1, -1), conversation.slice(-6));
  assert.doesNotMatch(JSON.stringify(result), /mock-provider-key/);
});

test("provider errors and timeout return the local answer", async t => {
  const rejected = withProvider(t, () => new Response("Provider unavailable", { status: 429 }));
  assert.equal((await request(example)).payload.source, "local_fallback");
  assert.equal(rejected.fetchMock.mock.callCount(), 1);
  rejected.fetchMock.mock.mockImplementationOnce((_, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  }));
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pending = request(example);
  t.mock.timers.tick(12_000);
  assert.deepEqual((await pending).payload, { answer: example.localAnswer, source: "local_fallback", category: "projects" });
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
