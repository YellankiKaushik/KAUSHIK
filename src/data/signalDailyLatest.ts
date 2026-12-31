import { SIGNAL_DAILY_URL } from "./signalDailyUrl.ts";

export const SIGNAL_DAILY_LATEST_URL = SIGNAL_DAILY_URL + "latest.json";
const MAX_SUMMARY_BYTES = 16_384;
const topics = new Set(["AI", "Research", "Tools", "Industry"]);

export type LatestSignalEdition = {
  title: string;
  topic: string;
  intro: string;
  published_at: string;
  slug: string;
};

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasFields(value: Record<string, unknown>, fields: string[]) {
  return Object.keys(value).length === fields.length &&
    fields.every(key => Object.prototype.hasOwnProperty.call(value, key));
}

function text(value: unknown, maximum: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maximum;
}

/** Accept only the public summary contract; never accept a caller-supplied URL or HTML. */
export function parseLatestSignalEdition(value: unknown): LatestSignalEdition | null {
  if (!record(value) || !hasFields(value, ["schema_version", "edition"]) || value.schema_version !== 1) {
    throw new Error("Unsupported Signal Daily summary");
  }
  const edition = value.edition;
  if (edition === null) return null;
  if (!record(edition) || !hasFields(edition, ["title", "topic", "intro", "published_at", "slug"]) ||
      !text(edition.title, 360) || !text(edition.topic, 20) || !topics.has(edition.topic) ||
      !text(edition.intro, 5000) || !text(edition.slug, 180) ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(edition.slug) ||
      !text(edition.published_at, 64) ||
      !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(edition.published_at) ||
      !Number.isFinite(Date.parse(edition.published_at))) {
    throw new Error("Invalid Signal Daily edition summary");
  }
  return {
    title: edition.title, topic: edition.topic, intro: edition.intro,
    published_at: edition.published_at, slug: edition.slug,
  };
}

export function latestSignalEditionUrl(edition: LatestSignalEdition) {
  return SIGNAL_DAILY_URL + "issue/" + encodeURIComponent(edition.slug) + "/";
}

/** One fixed public GET, no cookies, referrer, redirects, or editor credentials. */
export async function fetchLatestSignalEdition(signal: AbortSignal, fetcher: typeof fetch = fetch) {
  const response = await fetcher(SIGNAL_DAILY_LATEST_URL, {
    signal, credentials: "omit", referrerPolicy: "no-referrer", redirect: "error",
    cache: "no-cache", headers: { Accept: "application/json" },
  });
  if (!response.ok || response.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" ||
      !response.body || Number(response.headers.get("content-length")) > MAX_SUMMARY_BYTES) {
    void response.body?.cancel().catch(() => undefined);
    throw new Error("Signal Daily summary unavailable");
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_SUMMARY_BYTES) {
        await reader.cancel();
        throw new Error("Signal Daily summary exceeds size limit");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } finally {
    reader.releaseLock();
  }
  return parseLatestSignalEdition(JSON.parse(body));
}
