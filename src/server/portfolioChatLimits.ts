import { createHmac, randomBytes, randomUUID } from "node:crypto";
import { isIP } from "node:net";

const minute = 60_000;
const ingressLimit = 30;
const ingress = new Map<string, { until: number; count: number }>();
const instanceSecret = randomBytes(32);
const provider = { until: 0, count: 0, inFlight: 0 };

export function clientAddress(headers: Record<string, string | string[] | undefined>, socketAddress?: string) {
  // Vercel overwrites X-Forwarded-For with its client address. Local servers use their socket.
  const address = process.env.VERCEL === "1" ? headers["x-forwarded-for"] : socketAddress;
  if (typeof address === "string" && isIP(address)) return address.toLowerCase().replace(/^::ffff:(?=\d+\.)/, "");
}

export function allowIngress(address: string | undefined) {
  const now = Date.now();
  const key = createHmac("sha256", instanceSecret).update(address ?? "unknown").digest("hex");
  let record = ingress.get(key);
  if (!record || record.until <= now) {
    if (!record && ingress.size >= 2048) {
      for (const [id, value] of ingress) if (value.until <= now) ingress.delete(id);
      if (ingress.size >= 2048) return false;
    }
    record = { until: now + minute, count: 0 };
    ingress.set(key, record);
  }
  if (record.count >= ingressLimit) return false;
  record.count++;
  return true;
}

export function reserveLocalProvider() {
  const now = Date.now();
  if (now >= provider.until) {
    provider.until = now + minute;
    provider.count = 0;
  }
  if (provider.count >= 20 || provider.inFlight >= 2) return;
  provider.count++;
  provider.inFlight++;
  return () => { provider.inFlight--; };
}

// Redis runs the admission script atomically on the shared primary. The lease TTL also
// covers function termination, lost responses and failed release commands.
const reserveScript = `
local clock = redis.call('TIME')
local now = clock[1] * 1000 + math.floor(clock[2] / 1000)
local minute = math.floor(now / 60000)
local day = math.floor(now / 86400000)
local limits = {KEYS[1] .. ':' .. minute, KEYS[2] .. ':' .. minute, KEYS[3] .. ':' .. day}
redis.call('ZREMRANGEBYSCORE', KEYS[4], '-inf', now)
if redis.call('ZCARD', KEYS[4]) >= 2 then return 0 end
for i = 1, 3 do
  if tonumber(redis.call('GET', limits[i]) or '0') >= tonumber(ARGV[i]) then return 0 end
end
for i = 1, 3 do
  redis.call('INCR', limits[i])
  redis.call('PEXPIREAT', limits[i], i == 3 and (day + 1) * 86400000 or (minute + 1) * 60000)
end
redis.call('ZADD', KEYS[4], now + 20000, ARGV[4])
redis.call('PEXPIRE', KEYS[4], 20000)
return 1
`;

export async function reserveSharedProvider(address: string | undefined) {
  const { UPSTASH_REDIS_REST_URL: endpoint, UPSTASH_REDIS_REST_TOKEN: token, PORTFOLIO_LIMITER_SALT: salt } = process.env;
  if (!address || !endpoint || !token || !salt || salt.length < 32) return;
  let url: URL;
  try { url = new URL(endpoint); } catch { return; }
  if (url.protocol !== "https:" || !url.hostname.endsWith(".upstash.io") || url.port ||
      url.username || url.password || url.pathname !== "/" || url.search || url.hash) return;

  const request = async (command: (string | number)[]) => {
    const response = await fetch(url.href, {
      method: "POST",
      redirect: "error",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(command),
      signal: AbortSignal.timeout(700),
    });
    if (!response.ok) throw new Error("Shared limiter unavailable");
    return (await response.json()).result;
  };
  const client = createHmac("sha256", salt).update(address).digest("hex");
  const lease = randomUUID();
  const scope = "portfolio-chat:{budget-v1}";
  const leases = `${scope}:leases`;
  const daily = Number(process.env.PORTFOLIO_PROVIDER_DAILY_LIMIT ?? 200);
  if (!Number.isSafeInteger(daily) || daily < 1 || daily > 1000) return;
  try {
    const allowed = await request(["EVAL", reserveScript, 4, `${scope}:client:${client}`,
      `${scope}:minute`, `${scope}:day`, leases, 6, 20, daily, lease]);
    if (allowed !== 1) return;
    return async () => {
      try { await request(["ZREM", leases, lease]); } catch { /* Redis expires the lease. */ }
    };
  } catch {
    return;
  }
}
