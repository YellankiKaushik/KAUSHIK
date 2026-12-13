import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";

const minute = 60_000;
const ingressLimit = 30;
const ingress = new Map<string, { until: number; count: number }>();
const instanceSecret = randomBytes(32);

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

// One limiter per warm handler. Independent handlers share only the injected store.
export function createLocalProviderLimiter() {
  const provider = { until: 0, count: 0, inFlight: 0 };
  return () => {
    const now = Date.now();
    if (now >= provider.until) {
      provider.until = now + minute;
      provider.count = 0;
    }
    if (provider.count >= 20 || provider.inFlight >= 2) return;
    provider.count++;
    provider.inFlight++;
    return () => { provider.inFlight--; };
  };
}
