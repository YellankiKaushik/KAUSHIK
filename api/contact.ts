import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";
import { contactLimits, normalizeContact, validContactEmail, validateContact, type ContactFields } from "../src/utils/contactValidation.js";

type Headers = Record<string, string | string[] | undefined>;
type Request = { method?: string; headers?: Headers; body?: unknown; socket?: { remoteAddress?: string } };
type Result = { ok: true } | { ok: false; code: string };
type Reply = { setHeader(name: string, value: string): void; status(code: number): { json(body: Result): void } };
type Options = { env?: NodeJS.ProcessEnv; fetcher?: typeof fetch; now?: () => number; timeoutMs?: number };
const fields = new Set(["name", "email", "message", "website", "requestId"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const windowMs = 10 * 60_000;

function clientIp(value: string | string[] | undefined) {
  if (typeof value !== "string" || value.includes("%") || !isIP(value)) return undefined;
  if (isIP(value) === 4) return value;
  // Canonicalize equivalent IPv6 spellings before deriving the quota key.
  const canonical = new URL(`http://[${value}]/`).hostname.slice(1, -1);
  const mapped = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(canonical);
  if (!mapped) return canonical;
  const high = parseInt(mapped[1], 16), low = parseInt(mapped[2], 16);
  return `${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`;
}

function trustedOrigin(headers: Headers, env: NodeJS.ProcessEnv) {
  const origin = headers.origin;
  if (typeof origin !== "string" || (headers["sec-fetch-site"] !== undefined && headers["sec-fetch-site"] !== "same-origin")) return false;
  if (env.VERCEL === "1" && env.VERCEL_ENV !== "development") {
    // Accept the approved production domain and the platform-provided preview hostname,
    // not arbitrary client-provided Host or X-Forwarded-Host values.
    return typeof headers.host === "string" && origin === `https://${headers.host}` &&
      (origin === "https://kaaush.vercel.app" || (!!env.VERCEL_URL && origin === `https://${env.VERCEL_URL}`));
  }
  return /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/.test(origin) && origin === `http://${headers.host}`;
}

async function boundedJson(response: Response): Promise<unknown> {
  // Provider responses should be small JSON acknowledgements, not arbitrary streams.
  if (!response.ok || response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json" ||
      Number(response.headers.get("content-length")) > 8192 || !response.body) {
    void response.body?.cancel().catch(() => {});
    return undefined;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0, json = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 8192) { void reader.cancel().catch(() => {}); return undefined; }
      json += decoder.decode(value, { stream: true });
    }
    return JSON.parse(json + decoder.decode());
  } finally { reader.releaseLock(); }
}

// One atomic operation checks both quotas before incrementing either. The keys
// share a Redis cluster hash slot; only a stable, pseudonymous address is stored.
const admissionScript = `
local visitor = tonumber(redis.call('GET', KEYS[1]) or '0')
local total = tonumber(redis.call('GET', KEYS[2]) or '0')
if visitor >= 4 or total >= 30 then return 0 end
for i = 1, 2 do
  if redis.call('EXISTS', KEYS[i]) == 0 then
    redis.call('SET', KEYS[i], 1, 'EX', 600)
  else
    redis.call('INCR', KEYS[i])
  end
end
return 1`;

function distributedConfig(env: NodeJS.ProcessEnv) {
  if (env.CONTACT_ADMISSION === undefined || env.CONTACT_ADMISSION === "local") return null;
  const { CONTACT_REDIS_URL: url, CONTACT_REDIS_TOKEN: token, CONTACT_RATE_SECRET: secret } = env;
  if (env.CONTACT_ADMISSION !== "redis" || !url || !/^https:\/\/[a-z0-9-]+\.upstash\.io\/?$/.test(url) ||
      !token || !/^[A-Za-z0-9_+=/.-]{10,1024}$/.test(token) || !secret || !/^[a-f0-9]{64}$/i.test(secret)) return undefined;
  return { url, token, secret };
}

async function distributedAdmission(config: NonNullable<ReturnType<typeof distributedConfig>>, address: string, fetcher: typeof fetch, signal: AbortSignal) {
  const digest = createHmac("sha256", config.secret).update(address).digest("hex");
  const response = await fetcher(config.url, {
    method: "POST", redirect: "error", signal,
    headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", admissionScript, "2", `contact:{quota}:ip:${digest}`, "contact:{quota}:total"]),
  });
  const result = await boundedJson(response);
  if (!result || typeof result !== "object" || "error" in result || !("result" in result)) return undefined;
  return result.result === 1 ? true : result.result === 0 ? false : undefined;
}

export function createContactHandler({ env = process.env, fetcher = fetch, now = Date.now, timeoutMs = 8000 }: Options = {}) {
  const secret = randomBytes(32);
  const counters = new Map<string, { until: number; count: number }>();
  let budget = { until: 0, count: 0 };
  let inFlight = 0;
  function reserve(address: string | undefined) {
    const time = now();
    // Hosted provider dispatch requires the platform-supplied single client IP.
    if (env.VERCEL === "1" && env.VERCEL_ENV !== "development" && !address) return false;
    const key = createHmac("sha256", secret).update(address ?? "unknown").digest("hex");
    for (const [id, entry] of counters) if (entry.until <= time) counters.delete(id);
    if (!counters.has(key) && counters.size >= 1024) return false;
    const entry = counters.get(key) ?? { until: time + windowMs, count: 0 };
    if (budget.until <= time) budget = { until: time + windowMs, count: 0 };
    if (entry.count >= 4 || budget.count >= 30 || inFlight >= 2) return false;
    entry.count++;
    counters.set(key, entry);
    budget.count++;
    return true;
  }

  return async function contact(req: Request, res: Reply) {
    res.setHeader("Cache-Control", "no-store");
    const fail = (status: number, code: string) => res.status(status).json({ ok: false, code });
    if (req.method !== "POST") { res.setHeader("Allow", "POST"); return fail(405, "method"); }
    const headers = req.headers ?? {};
    if (!trustedOrigin(headers, env)) return fail(403, "origin");
    if (typeof headers["content-type"] !== "string" || headers["content-type"].split(";", 1)[0].trim().toLowerCase() !== "application/json" ||
        (headers["content-encoding"] !== undefined && headers["content-encoding"] !== "identity")) return fail(415, "content_type");
    const length = headers["content-length"];
    if (length !== undefined && (typeof length !== "string" || !/^\d+$/.test(length))) return fail(400, "invalid");
    if (length !== undefined && Number(length) > contactLimits.bodyBytes) return fail(413, "too_large");
    let body: unknown = req.body;
    try {
      if (Buffer.isBuffer(body)) {
        if (body.length > contactLimits.bodyBytes) return fail(413, "too_large");
        body = body.toString("utf8");
      }
      if (typeof body === "string") {
        if (Buffer.byteLength(body) > contactLimits.bodyBytes) return fail(413, "too_large");
        body = JSON.parse(body);
      }
      if (Buffer.byteLength(JSON.stringify(body) ?? "") > contactLimits.bodyBytes) return fail(413, "too_large");
    } catch { return fail(400, "invalid"); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "invalid");
    const data = body as Record<string, unknown>;
    if (Object.keys(data).length !== fields.size || Object.keys(data).some(key => !fields.has(key)) ||
        typeof data.name !== "string" || typeof data.email !== "string" || typeof data.message !== "string" ||
        data.website !== "" || typeof data.requestId !== "string" || !uuid.test(data.requestId)) return fail(400, "invalid");
    const contact = { name: data.name, email: data.email, message: data.message } satisfies ContactFields;
    if (Object.keys(validateContact(contact)).length) return fail(400, "invalid");
    const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env;
    // Keep existing deployments compatible when unset. An explicit off or invalid
    // switch always fails closed; activating a hosted service remains an owner action.
    if ((env.CONTACT_DELIVERY !== undefined && env.CONTACT_DELIVERY !== "on") ||
        !key || !/^[A-Za-z0-9_-]{10,256}$/.test(key) || !to || !validContactEmail(to) || !from || !validContactEmail(from)) return fail(503, "unavailable");
    const admission = distributedConfig(env);
    if (admission === undefined) return fail(503, "unavailable");
    const address = clientIp(env.VERCEL === "1" ? headers["x-forwarded-for"] : req.socket?.remoteAddress);
    if (admission && !address) return fail(503, "unavailable");
    const deny = () => { res.setHeader("Retry-After", "600"); return fail(429, "rate_limited"); };
    if (!reserve(address)) return deny();
    const normalized = normalizeContact(contact);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    inFlight++;
    try {
      if (admission && address) {
        try {
          const allowed = await distributedAdmission(admission, address, fetcher, controller.signal);
          if (allowed === false) return deny();
          if (allowed !== true || controller.signal.aborted) return fail(503, "unavailable");
        } catch { return fail(503, "unavailable"); }
      }
      const response = await fetcher("https://api.resend.com/emails", {
        method: "POST", redirect: "error", signal: controller.signal,
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `portfolio-contact/${data.requestId}` },
        body: JSON.stringify({ from, to: [to], reply_to: normalized.email,
          subject: "KAUSHIK Portfolio contact message",
          text: `Name: ${normalized.name}\nEmail: ${normalized.email}\n\nMessage:\n${normalized.message}` }),
      });
      const result = await boundedJson(response);
      if (controller.signal.aborted || !result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id.trim()) return fail(502, "delivery_failed");
      return res.status(200).json({ ok: true });
    } catch { return fail(502, "delivery_failed"); }
    finally { clearTimeout(timeout); inFlight--; }
  };
}

export default createContactHandler();
