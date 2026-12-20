import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { after, test } from "node:test";
import { pathToFileURL } from "node:url";
import { createServer } from "vite";

let createContactHandler, validateContact;
const buildOutput = process.env.PORTFOLIO_VERCEL_OUTPUT;
if (buildOutput) {
  const functionDirectory = resolve(buildOutput, "functions/api/contact.func");
  const config = JSON.parse(await readFile(resolve(functionDirectory, ".vc-config.json"), "utf8"));
  assert.equal(config.runtime, "nodejs24.x");
  assert.match(process.version, /^v24\./);
  const packaged = await import(pathToFileURL(resolve(functionDirectory, config.handler)));
  assert.equal(typeof packaged.default, "function");
  ({ createContactHandler } = packaged);
  ({ validateContact } = await import(pathToFileURL(resolve(functionDirectory, "src/utils/contactValidation.js"))));
  console.log(`Testing Vercel's packaged contact handler with ${config.runtime}`);
} else {
  const vite = await createServer({ appType: "custom", cacheDir: "node_modules/.cache/contact-tests-" + process.pid,
    optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false, watch: null } });
  after(() => vite.close());
  ({ createContactHandler } = await vite.ssrLoadModule("/api/contact.ts"));
  ({ validateContact } = await vite.ssrLoadModule("/src/utils/contactValidation.ts"));
}
const env = { RESEND_API_KEY: "synthetic-test-key", CONTACT_TO_EMAIL: "owner@example.test", CONTACT_FROM_EMAIL: "contact@example.test" };
const headers = { origin: "http://localhost:5173", host: "localhost:5173", "content-type": "application/json", "sec-fetch-site": "same-origin" };
const payload = () => ({ name: " Test Visitor ", email: "visitor@example.test", message: "A synthetic message.\r\n<test> plain text.", website: "", requestId: randomUUID() });
function fixture(options = {}) {
  const calls = [];
  const handler = createContactHandler({ env, fetcher: async (url, init) => { calls.push({ url, init }); return Response.json({ id: "synthetic-id" }); }, ...options });
  return { handler, calls };
}
async function request(handler, body = payload(), overrides = {}) {
  const result = { headers: {} };
  await handler({ method: "POST", headers, socket: { remoteAddress: "192.0.2.1" }, body, ...overrides }, {
    setHeader(key, value) { result.headers[key] = value; }, status(code) { result.status = code; return this; }, json(data) { result.body = data; },
  });
  assert.equal(result.headers["Cache-Control"], "no-store");
  return result;
}
test("contact validates and forwards only plain text to the configured sender and recipient", async () => {
  const { handler, calls } = fixture();
  const body = payload();
  const result = await request(handler, body);
  assert.equal(result.status, 200); assert.deepEqual(result.body, { ok: true });
  assert.equal(calls.length, 1); assert.equal(calls[0].url, "https://api.resend.com/emails");
  const delivered = JSON.parse(calls[0].init.body);
  assert.deepEqual(delivered, { from: env.CONTACT_FROM_EMAIL, to: [env.CONTACT_TO_EMAIL], reply_to: body.email,
    subject: "KAUSHIK Portfolio contact message", text: "Name: Test Visitor\nEmail: visitor@example.test\n\nMessage:\nA synthetic message.\n<test> plain text." });
  assert.equal(calls[0].init.headers["Idempotency-Key"], `portfolio-contact/${body.requestId}`);
  await request(handler, body);
  assert.equal(calls[1].init.headers["Idempotency-Key"], calls[0].init.headers["Idempotency-Key"]);
});
test("contact rejects protocol, origin, size, honeypot, invalid or extra fields before provider", async () => {
  const { handler, calls } = fixture();
  const cases = [
    [payload(), { method: "GET" }, 405], [payload(), { headers: { ...headers, origin: "https://unknown.test" } }, 403],
    [payload(), { headers: { ...headers, "sec-fetch-site": "cross-site" } }, 403], [payload(), { headers: { ...headers, origin: undefined } }, 403],
    [payload(), { headers: { ...headers, "content-type": "text/plain" } }, 415], [payload(), { headers: { ...headers, "content-encoding": "gzip" } }, 415],
    [payload(), { headers: { ...headers, "content-length": "17000" } }, 413], ["x".repeat(17000), {}, 413],
    [{ ...payload(), message: "x".repeat(17000) }, {}, 413], [{ ...payload(), message: "short" }, {}, 400],
    [{ ...payload(), email: "invalid" }, {}, 400], [{ ...payload(), email: "visitor@example.test\r\nBcc: extra@example.test" }, {}, 400],
    [{ ...payload(), name: "" }, {}, 400], [{ ...payload(), name: "x".repeat(101) }, {}, 400],
    [{ ...payload(), website: "spam" }, {}, 400], [{ ...payload(), to: "other@example.test" }, {}, 400],
    [{ ...payload(), requestId: "invalid" }, {}, 400], [{ ...payload(), message: undefined }, {}, 400], ["{", {}, 400],
  ];
  for (const [body, override, code] of cases) assert.equal((await request(handler, body, override)).status, code);
  assert.equal(calls.length, 0);
});
test("contact production accepts only known origin or platform preview", async () => {
  const { handler, calls } = fixture({ env: { ...env, VERCEL: "1", VERCEL_URL: "preview.example.test" } });
  assert.equal((await request(handler, payload(), { headers })).status, 403);
  for (const origin of ["https://kaaush.vercel.app", "https://preview.example.test"]) {
    assert.equal((await request(handler, payload(), { headers: { ...headers, origin, host: new URL(origin).host, "x-forwarded-for": "192.0.2.1" } })).status, 200);
  }
  assert.equal((await request(handler, payload(), { headers: { ...headers, origin: "https://kaaush.vercel.app", host: "preview.example.test" } })).status, 403);
  assert.equal(calls.length, 2);
});
test("contact requires a single valid hosted address before provider dispatch", async () => {
  const { handler, calls } = fixture({ env: { ...env, VERCEL: "1" } });
  for (const address of [undefined, "unknown", "192.0.2.1, 192.0.2.2", ["192.0.2.1"], "fe80::1%eth0"]) {
    assert.equal((await request(handler, payload(), { headers: { ...headers, origin: "https://kaaush.vercel.app", host: "kaaush.vercel.app", "x-forwarded-for": address } })).status, 429);
  }
  assert.equal(calls.length, 0);
});
test("contact quota consolidates equivalent IPv6 and mapped IPv4 addresses", async () => {
  const { handler, calls } = fixture();
  for (const address of ["192.0.2.1", "::ffff:192.0.2.1", "::ffff:c000:201", "0:0:0:0:0:ffff:c000:0201"]) {
    assert.equal((await request(handler, payload(), { socket: { remoteAddress: address } })).status, 200);
  }
  assert.equal((await request(handler)).status, 429);
  assert.equal(calls.length, 4);
  for (const address of ["2001:db8::1", "2001:0db8:0:0:0:0:0:1", "2001:DB8::1", "2001:db8:0:0::1"]) {
    assert.equal((await request(handler, payload(), { socket: { remoteAddress: address } })).status, 200);
  }
  assert.equal((await request(handler, payload(), { socket: { remoteAddress: "2001:db8::1" } })).status, 429);
});
test("contact explicit disable or invalid switch never calls a configured provider", async () => {
  for (const value of ["off", "", "ON", "unexpected"]) {
    const { handler, calls } = fixture({ env: { ...env, CONTACT_DELIVERY: value } });
    assert.equal((await request(handler)).status, 503);
    assert.equal(calls.length, 0);
  }
  const { handler, calls } = fixture({ env: { ...env, CONTACT_DELIVERY: "on" } });
  assert.equal((await request(handler)).status, 200);
  assert.equal(calls.length, 1);
});
test("contact limits provider attempts per address and replenishes window", async () => {
  let now = 0;
  const { handler, calls } = fixture({ now: () => now });
  for (let index = 0; index < 4; index++) assert.equal((await request(handler)).status, 200);
  const denied = await request(handler); assert.equal(denied.status, 429); assert.equal(denied.headers["Retry-After"], "600");
  assert.equal(calls.length, 4); now += 600001; assert.equal((await request(handler)).status, 200);
});
test("contact unavailable configuration never calls provider", async () => {
  const { handler, calls } = fixture({ env: {} });
  const result = await request(handler);
  assert.equal(result.status, 503);
  assert.deepEqual(result.body, { ok: false, code: "unavailable" });
  assert.equal(calls.length, 0);
});
const sharedEnv = { ...env, CONTACT_ADMISSION: "redis", CONTACT_REDIS_URL: "https://synthetic.upstash.io", CONTACT_REDIS_TOKEN: "synthetic-token", CONTACT_RATE_SECRET: "ab".repeat(32) };
test("optional shared admission coordinates separate handler instances and sends only pseudonymous identifiers", async () => {
  const counts = new Map(); let total = 0, deliveries = 0;
  const fetcher = async (url, init) => {
    if (url === sharedEnv.CONTACT_REDIS_URL) {
      const [command, script, keys, visitor, global] = JSON.parse(init.body);
      assert.equal(command, "EVAL"); assert.equal(keys, "2"); assert.match(script, /redis.call\('SET', KEYS\[i\], 1, 'EX', 600\)/);
      assert.match(visitor, /^contact:\{quota\}:ip:[a-f0-9]{64}$/); assert.equal(global, "contact:{quota}:total");
      assert.equal(init.redirect, "error"); assert.equal(init.headers.Authorization, "Bearer synthetic-token");
      assert.ok(!init.body.includes("192.0.2.1") && !init.body.includes("visitor@example.test"));
      const count = counts.get(visitor) ?? 0;
      if (count >= 4 || total >= 30) return Response.json({ result: 0 });
      counts.set(visitor, count + 1); total++; return Response.json({ result: 1 });
    }
    assert.equal(url, "https://api.resend.com/emails"); deliveries++; return Response.json({ id: "synthetic-id" });
  };
  const a = fixture({ env: sharedEnv, fetcher }).handler, b = fixture({ env: sharedEnv, fetcher }).handler;
  for (let i = 0; i < 4; i++) assert.equal((await request(i % 2 ? a : b)).status, 200);
  assert.equal((await request(b, payload(), { socket: { remoteAddress: "::ffff:192.0.2.1" } })).status, 429);
  for (let i = 2; i <= 27; i++) assert.equal((await request(i % 2 ? a : b, payload(), { socket: { remoteAddress: `192.0.2.${i}` } })).status, 200);
  assert.equal((await request(a, payload(), { socket: { remoteAddress: "192.0.2.28" } })).status, 429);
  assert.equal(deliveries, 30);
});
test("shared admission fails closed on invalid configuration, denial, malformed response, HTTP failure and timeout", async () => {
  for (const env of [{ ...sharedEnv, CONTACT_ADMISSION: "typo" }, { ...sharedEnv, CONTACT_REDIS_URL: "https://example.test" }, { ...sharedEnv, CONTACT_REDIS_TOKEN: "" }, { ...sharedEnv, CONTACT_RATE_SECRET: "weak" }]) {
    const { handler, calls } = fixture({ env }); assert.equal((await request(handler)).status, 503); assert.equal(calls.length, 0);
  }
  for (const [result, status] of [[() => Response.json({ result: 0 }), 429], [() => Response.json({ result: "1" }), 503], [() => Response.json({ result: 1, error: "private" }), 503], [() => Response.json({ result: 1 }, { status: 500 }), 503], [() => Response.json({ result: "x".repeat(9000) }), 503], [() => { throw new Error("private"); }, 503], [(_url, init) => new Promise((_resolve, reject) => init.signal.addEventListener("abort", () => reject(new Error("timeout")))), 503]]) {
    let calls = 0;
    const handler = fixture({ env: sharedEnv, timeoutMs: 20, fetcher: async (url, init) => { assert.equal(url, sharedEnv.CONTACT_REDIS_URL); calls++; return result(url, init); } }).handler;
    assert.equal((await request(handler)).status, status); assert.equal(calls, 1);
  }
});
test("contact rejects missing or malformed configuration before provider access", async () => {
  for (const configuration of [{ ...env, RESEND_API_KEY: "" }, { ...env, CONTACT_FROM_EMAIL: "bad sender" },
    { ...env, CONTACT_TO_EMAIL: "owner@example.test\r\nBcc: other@example.test" }]) {
    const { handler, calls } = fixture({ env: configuration });
    assert.equal((await request(handler)).status, 503);
    assert.equal(calls.length, 0);
  }
});
test("contact global budget applies across addresses and concurrency stays bounded", async () => {
  const { handler, calls } = fixture();
  for (let index = 1; index <= 30; index++) {
    assert.equal((await request(handler, payload(), { socket: { remoteAddress: `192.0.2.${index}` } })).status, 200);
  }
  assert.equal((await request(handler, payload(), { socket: { remoteAddress: "192.0.2.31" } })).status, 429);
  assert.equal(calls.length, 30);
  const releases = [];
  const pending = fixture({ fetcher: () => new Promise(resolve => releases.push(resolve)) });
  const first = request(pending.handler), second = request(pending.handler);
  assert.equal((await request(pending.handler)).status, 429);
  for (const release of releases) release(Response.json({ id: "synthetic" }));
  assert.equal((await first).status, 200); assert.equal((await second).status, 200);
});
test("contact rejects provider errors, malformed success and timeout without leaking details", async () => {
  for (const fetcher of [async () => Response.json({ error: "private provider error" }, { status: 401 }),
    async () => Response.json({}), async () => new Response("<html>error</html>"), async () => Response.json({ id: "x".repeat(9000) }), async () => { throw new Error("network secret"); },
    async (_url, init) => new Promise((_resolve, reject) => init.signal.addEventListener("abort", () => reject(new Error("timeout"))))]) {
    const { handler } = fixture({ fetcher, timeoutMs: 10 });
    const result = await request(handler);
    assert.equal(result.status, 502); assert.deepEqual(result.body, { ok: false, code: "delivery_failed" });
  }
});
test("shared field validation matches browser constraints", () => {
  assert.deepEqual(validateContact({ name: "Visitor", email: "visitor@example.test", message: "A long enough message" }), {});
  assert.deepEqual(Object.keys(validateContact({ name: " ", email: "not email", message: "short" })), ["name", "email", "message"]);
});
