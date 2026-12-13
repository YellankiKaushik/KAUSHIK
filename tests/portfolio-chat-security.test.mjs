import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { after, test } from "node:test";
import { createServer } from "vite";

const vite = await createServer({
  appType: "custom",
    cacheDir: "node_modules/.cache/portfolio-chat-security-tests-" + process.pid,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
const { default: defaultHandler, createPortfolioChatHandler } = await vite.ssrLoadModule("/api/portfolio-chat.ts");
const { admitProvider, createChatCounters } = await vite.ssrLoadModule("/src/server/portfolioChatAdmission.ts");
const { evidenceForAnswer, providerEvidence } = await vite.ssrLoadModule("/src/server/portfolioChatEvidence.ts");
const { getPortfolioAnswer } = await vite.ssrLoadModule("/src/utils/portfolioChatbotEngine.ts");

const rows = [];
after(async () => {
  await vite.close();
  if (process.env.PORTFOLIO_SECURITY_RESULTS) {
    writeFileSync(process.env.PORTFOLIO_SECURITY_RESULTS, JSON.stringify(rows, null, 2) + "\n");
  }
});

const eligible = { message: "Show his strongest projects" };
const json = { "content-type": "application/json" };
const admitted = { async consume() { return true; } };
const selected = '{"evidenceIds":["collection:projects:summary"]}';
const reply = (content = selected, finish_reason = "stop") =>
  Response.json({ choices: [{ finish_reason, message: { content } }] });
let clock = Date.UTC(2038, 1, 1);

async function request(handler, body = eligible, options = {}) {
  const method = Object.hasOwn(options, "method") ? options.method : "POST";
  const headers = options.headers ?? json;
  const address = options.address === null ? undefined : options.address ?? "192.0.2.51";
  const result = { headers: {} };
  await handler({ method, headers, body, socket: { remoteAddress: address } }, {
    setHeader(name, value) { result.headers[name] = value; },
    status(status) { result.status = status; return this; },
    json(response) { result.response = response; },
  });
  assert.equal(result.headers["Cache-Control"], "no-store");
  return result;
}

function scenario(id, finding, purpose, expected, run) {
  test(id + " " + purpose, async t => {
    const previous = Object.fromEntries(["OPENROUTER_API_KEY", "PORTFOLIO_PAID_AI", "VERCEL"]
      .map(name => [name, process.env[name]]));
    process.env.OPENROUTER_API_KEY = "synthetic-provider-key";
    process.env.PORTFOLIO_PAID_AI = "on";
    delete process.env.VERCEL;
    clock += 120_000;
    t.mock.method(Date, "now", () => clock);
    const calls = [];
    let response = () => reply();
    t.mock.method(globalThis, "fetch", (url, options) => {
      assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
      calls.push(options);
      return response(options);
    });
    const result = {
      id, finding, purpose, expected,
      preconditions: "Isolated Vite SSR fixture, synthetic credential, controlled clock, network intercepted.",
      environment: "Local Node " + process.version,
      evidence: "tests/portfolio-chat-security.test.mjs, " + id,
      limitations: "Synthetic fixture, no production requests or external shared store.",
    };
    try {
      result.actual = await run({ t, calls, respond: fn => { response = fn; } });
      result.passed = true;
    } catch (error) {
      result.actual = error.message;
      result.passed = false;
      throw error;
    } finally {
      rows.push(result);
      for (const [name, value] of Object.entries(previous)) {
        if (value === undefined) delete process.env[name];
        else process.env[name] = value;
      }
    }
  });
}

const fallback = async (handler, options, body = eligible) => {
  const result = await request(handler, body, options);
  assert.equal(result.status, 200);
  assert.equal(result.response.source, "local_fallback");
  assert.equal(result.response.answer, getPortfolioAnswer(body.message, body.contextId).content);
  return result;
};

function providerCase(id, purpose, provider, body = eligible, finding = "AI-01") {
  scenario(id, finding, purpose, "200, deterministic response, one mocked call", async ({ calls, respond }) => {
    respond(provider);
    await fallback(createPortfolioChatHandler(admitted), {}, body);
    assert.equal(calls.length, 1);
    return "200 local_fallback and exact app-owned answer after one mocked call.";
  });
}

providerCase("M01", "Reject a plausible but unsupported fictional award", () => reply("Kaushik received the Synthetic Gold Award 2044."));
providerCase("M02", "Fall back on provider unavailability", () => new Response(null, { status: 503 }));
providerCase("M03", "Fall back when completion is incomplete", () => reply(selected, "length"));
providerCase("M04", "Discard the unapproved example-domain link", () => reply("See https://unapproved.example.test/path"));
providerCase("M05", "Discard an empty completion", () => reply(""));
scenario("M06", "API-01", "Missing or invalid client identity cannot spend", "200 local fallback, zero calls", async ({ calls }) => {
  await fallback(createPortfolioChatHandler(admitted), { address: null });
  assert.equal(calls.length, 0);
  return "Fallback with zero provider calls.";
});
scenario("M07", "DATA-01", "Contact remains deterministic even with provider admission available", "200 local fallback, zero calls", async ({ calls }) => {
  await fallback(createPortfolioChatHandler(admitted), {}, { message: "Where can I contact him?" });
  assert.equal(calls.length, 0);
  return "200 contact fallback and zero provider calls.";
});

const requestCases = [
  ["M08", "Reject unknown top-level data", { ...eligible, revision: 1 }, {}, 400],
  ["M09", "Reject GET on the chat function", eligible, { method: "GET" }, 405],
  ["M10", "Reject malformed wire JSON", "}", {}, 400],
  ["M11", "Reject text/plain request", eligible, { headers: { "content-type": "text/plain" } }, 415],
  ["M12", "Reject a JSON array in place of an object", "[]", {}, 400],
  ["M13", "Reject a message above the code-unit limit", { message: "p".repeat(1001) }, {}, 400],
  ["M14", "Reject a whitespace-only question", { message: " \n\t " }, {}, 400],
  ["M15", "Reject legacy history with missing role", { ...eligible, conversation: [{ content: "Missing role" }] }, {}, 400],
  ["S01", "Reject HEAD on the JSON function", eligible, { method: "HEAD" }, 405],
  ["S02", "Reject a browser preflight without opening cross-origin chat", eligible, { method: "OPTIONS" }, 405],
  ["S03", "Reject an omitted method", eligible, { method: undefined }, 405],
  ["S04", "Reject a declared compressed body", eligible, { headers: { ...json, "content-encoding": "gzip" } }, 415],
  ["S05", "Reject ambiguous content type headers", eligible, { headers: { "content-type": ["application/json", "text/plain"] } }, 415],
  ["S06", "Reject a missing content type", eligible, { headers: {} }, 415],
  ["S07", "Reject a binary media type with JSON-looking body", JSON.stringify(eligible), { headers: { "content-type": "application/octet-stream" } }, 415],
  ["S08", "Reject ambiguous duplicate content lengths", eligible, { headers: { ...json, "content-length": ["3", "4"] } }, 400],
  ["S09", "Reject a negative declared length", eligible, { headers: { ...json, "content-length": "-1" } }, 400],
  ["S10", "Reject an oversized declared length before JSON parsing", "invalid", { headers: { ...json, "content-length": "98305" } }, 413],
  ["S11", "Reject unchecked UTF-8 size of a raw string", "é".repeat(49153), {}, 413],
  ["S12", "Reject an oversized binary body", Buffer.alloc(98305), {}, 413],
  ["S13", "Reject large string fields in platform-parsed JSON", { message: "é".repeat(49153) }, {}, 413],
  ["S14", "Reject null JSON instead of a request object", "null", {}, 400],
  ["S15", "Reject a numeric message in a parsed object", { message: 4 }, {}, 400],
  ["S16", "Reject Unicode non-breaking space alone", { message: "\u00a0" }, {}, 400],
  ["S17", "Reject a message over the boundary with astral characters", { message: "🧪".repeat(501) }, {}, 400],
  ["S18", "Reject array-valued legacy proposed answer", { ...eligible, localAnswer: [] }, {}, 400],
  ["S19", "Reject excessively long legacy proposed answer", { ...eligible, localAnswer: "p".repeat(4001) }, {}, 400],
  ["S20", "Reject a legacy category above its limit", { ...eligible, category: "n".repeat(81) }, {}, 400],
  ["S21", "Reject legacy history as nested object", { ...eligible, conversation: { messages: [] } }, {}, 400],
  ["S22", "Reject seven legacy history entries", { ...eligible, conversation: Array.from({ length: 7 }, () => ({ role: "user", content: "Fixture" })) }, {}, 400],
  ["S23", "Reject a legacy system role", { ...eligible, conversation: [{ role: "system", content: "Fixture" }] }, {}, 400],
  ["S24", "Reject extra metadata in legacy history", { ...eligible, conversation: [{ role: "user", content: "Fixture", data: "extra" }] }, {}, 400],
  ["S25", "Reject an overlong legacy history turn", { ...eligible, conversation: [{ role: "assistant", content: "p".repeat(1001) }] }, {}, 400],
  ["S26", "Reject a non-string context ID", { ...eligible, contextId: ["project:hazlo"] }, {}, 400],
  ["S27", "Reject unsupported context entity classifications", { ...eligible, contextId: "private:sample" }, {}, 400],
  ["S28", "Reject a context containing a route instead of a catalog ID", { ...eligible, contextId: "project:folder/name" }, {}, 400],
  ["S29", "Reject an overlong contextual slug", { ...eligible, contextId: "project:" + "s".repeat(121) }, {}, 400],
  ["S30", "Reject unsupported identity body encoding as an array", eligible, { headers: { ...json, "content-encoding": ["identity"] } }, 415],
];

for (const [id, purpose, body, options, status] of requestCases) {
  scenario(id, id === "M15" || /^S2[1-9]$/.test(id) ? "DATA-01" : "API-01",
    purpose, status + " and no provider call", async ({ calls }) => {
      const result = await request(createPortfolioChatHandler(admitted), body, options);
      assert.equal(result.status, status);
      assert.equal(calls.length, 0);
      if (status === 405) assert.equal(result.headers.Allow, "POST");
      return result.status + " with no provider call.";
    });
}

const providerCases = [
  ["S31", "Reject a missing finish reason", () => Response.json({ choices: [{ message: { content: selected } }] })],
  ["S32", "Reject a refusal finish reason", () => reply(selected, "content_filter")],
  ["S33", "Reject a response with multiple choices", () => Response.json({ choices: [{ finish_reason: "stop" }, { finish_reason: "stop" }] })],
  ["S34", "Reject a choice without a message object", () => Response.json({ choices: [{ finish_reason: "stop" }] })],
  ["S35", "Reject structured non-string provider content", () => reply({ evidenceIds: ["collection:projects:summary"] })],
  ["S36", "Reject an incomplete provider JSON envelope", () => new Response("{", { headers: { "content-type": "application/json" } })],
  ["S37", "Reject a declared oversized provider response", () => new Response("{}", { headers: { "content-type": "application/json", "content-length": "65537" } })],
  ["S38", "Reject the streaming response byte excess", () => new Response("é".repeat(32769), { headers: { "content-type": "application/json" } })],
  ["S39", "Reject an output with a recognized but wrong entity ID", () => reply('{"evidenceIds":["project:hazlo:summary"]}')],
  ["S40", "Reject an output with an empty selection", () => reply('{"evidenceIds":[]}')],
  ["S41", "Reject duplicate evidence references within a selection", () => reply('{"evidenceIds":["collection:projects:summary","collection:projects:summary"]}')],
  ["S42", "Reject duplicated JSON selection properties", () => reply('{"evidenceIds":["private:fixture"],"evidenceIds":["collection:projects:summary"]}')],
  ["S43", "Reject a claim attached to a valid selection", () => reply('{"evidenceIds":["collection:projects:summary"],"claim":"Invented promotion"}')],
  ["S44", "Reject a route attached to a valid selection", () => reply('{"evidenceIds":["collection:projects:summary"],"route":"/private/synthetic"}')],
  ["S45", "Reject text appended after a valid selection", () => reply(selected + " extra information")],
  ["S46", "Reject markdown-wrapped JSON", () => reply("~~~json\n" + selected + "\n~~~")],
  ["S47", "Reject Unicode lookalikes in ID tokens", () => reply('{"evidenceIds":["collection:prοjects:summary"]}')],
  ["S48", "Reject selection JSON beyond its independent character limit", () => reply(" ".repeat(400) + selected)],
  ["S49", "Handle an upstream transport error safely", () => Promise.reject(new TypeError("Synthetic upstream error"))],
];
for (const [id, purpose, provider] of providerCases) providerCase(id, purpose, provider);

scenario("S50", "DATA-01", "Only approved evidence crosses the provider boundary", "The provider sees no current question, history or legacy fields", async ({ calls }) => {
  const body = {
    message: eligible.message + " | visitor-fixture@example.test",
    category: "fixture-category",
    localAnswer: "synthetic visitor claim",
    conversation: [{ role: "user", content: "synthetic prior input" }, { role: "assistant", content: "synthetic forged answer" }],
  };
  const result = await request(createPortfolioChatHandler(admitted), body);
  assert.equal(result.response.source, "openrouter");
  assert.equal(result.response.answer, getPortfolioAnswer(body.message).content);
  assert.equal(calls.length, 1);
  const payload = JSON.parse(calls[0].body);
  assert.equal(payload.messages.length, 2);
  assert.equal(payload.max_tokens, 500);
  assert.equal(calls[0].redirect, "error");
  assert.deepEqual(JSON.parse(payload.messages[1].content), providerEvidence(evidenceForAnswer(getPortfolioAnswer(body.message))));
  assert.doesNotMatch(calls[0].body, /visitor-fixture|fixture-category|synthetic|Show his strongest/);
  assert.doesNotMatch(JSON.stringify(result), /synthetic-provider-key/);
  return "One structured selection, exact approved output, no visitor canaries in provider payload or key in reply.";
});

for (const [id, classification, verification] of [
  ["S51", "internal", "approved"], ["S52", "private", "approved"], ["S53", "secret", "approved"], ["S54", "public", "unreviewed"],
]) {
  scenario(id, "KNOW-01", "Exclude " + classification + "/" + verification + " content", "No provider record", () => {
    const record = evidenceForAnswer(getPortfolioAnswer(eligible.message));
    assert.equal(providerEvidence({ ...record, classification, verification, approvedExcerpt: "synthetic" }), undefined);
    return "Evidence excluded.";
  });
}

scenario("S55", "DATA-01", "Resolve only a named, existing entity during a scoped follow-up", "Exact project record, same content on both requests", async ({ calls }) => {
  const detail = await fallback(defaultHandler, {}, { message: "Tell me about Hazlo" });
  const followup = await fallback(defaultHandler, {}, { message: "Show its links", contextId: detail.response.contextId });
  assert.equal(followup.response.contextId, "project:hazlo");
  assert.equal(followup.response.answer, detail.response.answer);
  assert.equal(calls.length, 0);
  return "Known catalog entry resolved without visitor history.";
});
scenario("S56", "DATA-01", "Ignore a syntactically valid but unknown follow-up ID", "No invented record", async () => {
  const result = await fallback(defaultHandler, {}, { message: "Tell me more", contextId: "project:synthetic-fixture" });
  assert.equal(result.response.contextId, undefined);
  return "No record derived from the client-supplied ID.";
});
scenario("S57", "DATA-01", "Explicit question takes precedence over a prior context ID", "Contact response, no stale project context", async () => {
  const result = await fallback(defaultHandler, {}, { message: "Where can I contact him?", contextId: "project:hazlo" });
  assert.equal(result.response.category, "contact");
  assert.equal(result.response.contextId, undefined);
  return "Explicit contact intent preserved.";
});

for (const [id, purpose, store] of [
  ["S58", "No configured shared budget closes provider admission", undefined],
  ["S59", "Shared limit exhaustion closes provider admission", { async consume() { return false; } }],
  ["S60", "Shared store exception closes provider admission", { async consume() { throw new Error("Fixture unavailable"); } }],
  ["S61", "Malformed shared response cannot be treated as admission", { async consume() { return { allowed: true }; } }],
  ["S62", "Missing store method fails closed", {}],
]) {
  scenario(id, "API-01", purpose, "Deterministic response and no paid call", async ({ calls }) => {
    await fallback(createPortfolioChatHandler(store));
    assert.equal(calls.length, 0);
    return "Fail-closed with zero provider calls.";
  });
}

scenario("S63", "API-01", "An unresponsive budget store is cancelled at its deadline", "Abort signal and denied admission", async () => {
  let signal;
  const result = await admitProvider({ consume(_policy, value) {
    signal = value;
    return new Promise(() => {});
  } });
  assert.equal(result, false);
  assert.equal(signal.aborted, true);
  return "Admission denied and store signal aborted.";
});
scenario("S64", "API-01", "Shared budget applies across two independent handler instances", "20 admitted across instances, no calls after exhaustion", async ({ calls }) => {
  const slots = new Map();
  const store = { async consume(policy) {
    const window = Math.floor(Date.now() / policy.windowMs);
    const key = policy.namespace + ":" + window;
    const used = slots.get(key) ?? 0;
    assert.equal(policy.limit, 20);
    if (used >= policy.limit) return false;
    slots.set(key, used + 1);
    return true;
  } };
  const handlers = [createPortfolioChatHandler(store), createPortfolioChatHandler(store)];
  for (let pair = 0; pair < 10; pair++) {
    const results = await Promise.all(handlers.map(handler => request(handler)));
    assert.deepEqual(results.map(result => result.response.source), ["openrouter", "openrouter"]);
  }
  await fallback(handlers[1]);
  assert.equal(calls.length, 20);
  clock += 60_000;
  assert.equal((await request(handlers[0])).response.source, "openrouter");
  return "20 across both handlers, no 21st in the window, admission resumed in a fresh mock window.";
});
scenario("S65", "API-01", "Emergency disable prevents shared-store work", "No store or provider call", async ({ calls }) => {
  let storeCalls = 0;
  process.env.PORTFOLIO_PAID_AI = "off";
  const store = { async consume() { storeCalls++; return true; } };
  await fallback(createPortfolioChatHandler(store));
  assert.equal(storeCalls, 0);
  assert.equal(calls.length, 0);
  return "Emergency setting bypassed store and provider.";
});
scenario("S66", "API-01", "Emergency disable during budget reservation prevents dispatch", "Reserved slot unused, no provider call", async ({ calls }) => {
  const store = { async consume() { process.env.PORTFOLIO_PAID_AI = "off"; return true; } };
  await fallback(createPortfolioChatHandler(store));
  assert.equal(calls.length, 0);
  return "Reservation did not dispatch after switch changed.";
});
scenario("S67", "API-01", "Local socket identity ignores spoofed forwarding input", "Invalid socket identity cannot spend", async ({ calls }) => {
  await fallback(createPortfolioChatHandler(admitted), { address: "unknown", headers: { ...json, "x-forwarded-for": "192.0.2.51" } });
  assert.equal(calls.length, 0);
  return "Header ignored in local mode.";
});
scenario("S68", "API-01", "Vercel ambiguous forwarding value cannot spend", "Multiple addresses denied", async ({ calls }) => {
  process.env.VERCEL = "1";
  await fallback(createPortfolioChatHandler(admitted), { headers: { ...json, "x-forwarded-for": "192.0.2.51, 192.0.2.52" } });
  assert.equal(calls.length, 0);
  return "Ambiguous forwarded identity denied.";
});
scenario("S69", "API-01", "Provider timeout aborts and releases local concurrency", "Fallback after timeout, next admitted call works", async ({ t, calls, respond }) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  respond(({ signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  }));
  const handler = createPortfolioChatHandler(admitted);
  const pending = fallback(handler);
  while (!calls.length) await new Promise(resolve => setImmediate(resolve));
  t.mock.timers.tick(12_000);
  await pending;
  assert.equal(calls[0].signal.aborted, true);
  respond(() => reply());
  assert.equal((await request(handler)).response.source, "openrouter");
  return "12-second mocked deadline aborted transport and the next request selected evidence.";
});
scenario("S70", "OPS-03", "Counters store no visitor attributes or provider output", "Only fixed counters, no raw input, no public metrics in response", async () => {
  const metrics = createChatCounters();
  const result = await fallback(createPortfolioChatHandler(undefined, metrics), {}, { message: "Show his strongest projects synthetic-private-canary" });
  const observed = metrics.snapshot();
  assert.equal(observed.accepted, 1);
  assert.equal(observed.provider_disabled, 1);
  assert.equal(observed.fallback, 1);
  assert.equal(observed.under_100ms + observed.under_1s + observed.at_least_1s, 1);
  assert.doesNotMatch(JSON.stringify({ observed, result }), /synthetic-private-canary|synthetic-provider-key/);
  assert.equal(result.response.accepted, undefined);
  return "Fixed numeric counters only, with no identity, provider content or visitor question.";
});
