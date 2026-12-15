import { canonicalPath, routeGroup, safeEvent, safeReferrer, validateClarityId, type AnalyticsEvent, type AnalyticsParams } from "./analyticsPolicy";
export type { AnalyticsEvent } from "./analyticsPolicy";

const configuredId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
const streamId = configuredId && /^G-[A-Z0-9]{10}$/.test(configuredId) &&
  !/^G-(?:([A-Z0-9])\1{9}|1234567890|0123456789)$/.test(configuredId) ? configuredId : undefined;
// Enhanced Measurement is controlled at the GA4 stream, not by the client.
// Require explicit confirmation for already-configured or newly added streams.
const gaId = import.meta.env.VITE_GA_PRIVACY_REVIEWED === "true" ? streamId : undefined;
export const analyticsConfigured = Boolean(gaId);
// Configuration is recognized, but Clarity is held off: DOM masking does not
// redact clicked or referring URLs, and denied storage still permits collection.
export const clarityConfigured = Boolean(validateClarityId(import.meta.env.VITE_CLARITY_PROJECT_ID));
export const consentKey = "kaushik:analytics-consent:v1";
type Consent = "unset" | "allow" | "off";
let consent: Consent = "unset";
let consentEpoch = 0;
let initialized = false;
let tagState: "idle" | "loading" | "ready" | "blocked" = "idle";
let lastPath: string | undefined;
let currentLocation: string | undefined;
let currentReferrer = "";
let rateWindow = 0;
let sent = 0;
const recent = new Map<string, number>();
const subscribers = new Set<() => void>();
const adsDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" } as const;

export const getAnalyticsConsent = () => consent;
export const analyticsAllowed = () => Boolean(gaId) && consent === "allow";
export const analyticsConsentEpoch = () => analyticsAllowed() ? consentEpoch : undefined;
export function subscribeAnalytics(listener: () => void) {
  subscribers.add(listener);
  return () => { subscribers.delete(listener); };
}

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(consentKey);
    return value === "allow" || value === "off" ? value : "unset";
  } catch { return "unset"; }
}

function disableTag(disabled: boolean) {
  if (gaId) Reflect.set(window, `ga-disable-${gaId}`, disabled);
}

function removeAnalyticsCookies() {
  // Remove this stream's host cookies and this site's legacy GA cookies.
  const names = ["kaushik_ga", "_ga"];
  if (streamId) names.push("kaushik_ga_" + streamId.slice(2), "_ga_" + streamId.slice(2));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}; SameSite=Lax`;
  }
}

function pageContext(path = window.location.pathname) {
  const canonical = canonicalPath(path, import.meta.env.BASE_URL);
  const pagePath = canonical === "/not-found" ? canonical : import.meta.env.BASE_URL.slice(0, -1) + canonical;
  const referrer = currentReferrer || safeReferrer(document.referrer);
  const group = routeGroup(canonical);
  return {
    page_path: pagePath,
    page_location: window.location.origin + pagePath,
    page_referrer: referrer || window.location.origin + "/",
    page_title: "KAUSHIK | " + group,
    route_group: group,
    ignore_referrer: !referrer,
  };
}

function enableTag() {
  if (!gaId || !analyticsAllowed() || tagState === "blocked") return;
  disableTag(false);
  if (tagState === "idle") {
    window.dataLayer = [];
    window.gtag = function () {
      // The Google tag's documented command queue uses Arguments objects.
      // eslint-disable-next-line prefer-rest-params
      if (window.dataLayer && (tagState === "ready" || window.dataLayer.length < 128)) window.dataLayer.push(arguments);
    };
  }
  window.gtag?.("consent", "default", { ...adsDenied, analytics_storage: "denied" });
  window.gtag?.("consent", "update", { ...adsDenied, analytics_storage: "granted" });
  window.gtag?.("set", "ads_data_redaction", true);
  window.gtag?.("set", "url_passthrough", false);
  if (tagState !== "ready") {
    tagState = "loading";
    window.gtag?.("js", new Date());
  }
  window.gtag?.("config", gaId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_prefix: "kaushik",
    cookie_domain: "none",
    cookie_expires: 5_184_000,
    cookie_update: false,
    cookie_flags: "SameSite=Lax",
    ...pageContext(),
  });
  if (document.getElementById("ga4-gtag-script")) return;

  const script = document.createElement("script");
  script.id = "ga4-gtag-script";
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
  script.onload = () => { tagState = "ready"; };
  script.onerror = () => {
    tagState = "blocked";
    if (window.dataLayer) window.dataLayer.length = 0;
  };
  document.head.appendChild(script);
}

function applyConsent(next: Consent) {
  if (consent === next) return;
  consent = next;
  consentEpoch++;
  lastPath = undefined;
  currentLocation = undefined;
  currentReferrer = "";
  recent.clear();
  try {
    if (analyticsAllowed()) {
      enableTag();
    } else {
      // The Google opt-out flag also covers SDK-generated events. Do not send
      // a denied-consent ping or invoke an SDK command after opting out.
      disableTag(true);
      if (tagState === "loading" && window.dataLayer) window.dataLayer.length = 0;
      removeAnalyticsCookies();
    }
  } catch { /* Analytics never blocks portfolio interactions. */ }
  for (const listener of subscribers) listener();
}

export function setAnalyticsConsent(next: "allow" | "off") {
  try { window.localStorage.setItem(consentKey, next); } catch { /* Apply in this tab. */ }
  applyConsent(next);
}

export function initializeAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    disableTag(true);
    const saved = readConsent();
    if (saved === "unset") removeAnalyticsCookies();
    applyConsent(saved);
    window.addEventListener("storage", event => {
      if (event.key === consentKey || event.key === null) applyConsent(readConsent());
    });
  } catch { /* Analytics never blocks startup. */ }
}

function ready() {
  return analyticsAllowed() && tagState !== "blocked" && typeof window.gtag === "function";
}

export function trackEvent(name: AnalyticsEvent, params?: AnalyticsParams) {
  if (!ready()) return;
  try {
    const safe = safeEvent(name, params);
    if (!safe) return;
    const tour = name.startsWith("tour_");
    if (!tour && document.querySelector(".portfolio-tour[open]")) return;
    const now = Date.now();
    if (now - rateWindow >= 60_000) { rateWindow = now; sent = 0; recent.clear(); }
    if (sent >= 120) return;
    const context = pageContext();
    const key = name + context.page_path + JSON.stringify(safe);
    const previous = recent.get(key);
    if (previous !== undefined && now - previous < 350) return;
    recent.set(key, now);
    sent++;
    window.gtag?.("event", name, { ...safe, ...context, send_to: gaId, interaction_source: tour ? "walkthrough" : "organic" });
  } catch { /* Analytics never blocks portfolio interactions. */ }
}

export function trackPageView(path: string) {
  if (!ready()) return;
  try {
    // Only the real router can change window.location.pathname. The tour
    // renders temporary route previews without changing browser history.
    if (path !== window.location.pathname || lastPath === path) return;
    currentReferrer = currentLocation ?? safeReferrer(document.referrer);
    const context = pageContext(path);
    lastPath = path;
    currentLocation = context.page_location;
    window.gtag?.("set", context);
    window.gtag?.("event", "page_view", { ...context, send_to: gaId, interaction_source: "organic" });
  } catch { /* Analytics never blocks navigation. */ }
}
