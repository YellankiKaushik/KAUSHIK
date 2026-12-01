export type AnalyticsValue = string | number | boolean;
export type AnalyticsParams = Record<string, AnalyticsValue>;

const configuredId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
const gaMeasurementId = configuredId && /^G-[A-Z0-9]{10}$/.test(configuredId) &&
  !/^G-(?:([A-Z0-9])\1{9}|1234567890|0123456789)$/.test(configuredId) ? configuredId : undefined;
const isDevelopment = import.meta.env.DEV;
const gtagScriptId = "ga4-gtag-script";

const logAnalyticsDebug = (eventName: string, params?: AnalyticsParams) => {
  if (isDevelopment) console.debug("[Analytics] " + eventName, params ?? {});
};

const hasGtag = () =>
  Boolean(gaMeasurementId) && typeof window !== "undefined" && typeof window.gtag === "function";

export const initializeAnalytics = () => {
  if (!gaMeasurementId || typeof window === "undefined" || window.__gaInitialized) return;

  window.__gaInitialized = true;
  try {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || (function () {
      // eslint-disable-next-line prefer-rest-params -- Preserve the Google tag command queue format.
      window.dataLayer?.push(arguments);
    });
    window.gtag("js", new Date());
    window.gtag("config", gaMeasurementId, { send_page_view: false });

    if (!document.getElementById(gtagScriptId)) {
      const script = document.createElement("script");
      script.id = gtagScriptId;
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaMeasurementId);
      document.head.appendChild(script);
    }
  } catch {
    // Analytics must never interrupt application startup.
  }
};

export const trackEvent = (eventName: string, params?: AnalyticsParams) => {
  logAnalyticsDebug(eventName, params);
  if (!hasGtag()) return;

  try {
    window.gtag("event", eventName, params);
  } catch {
    // Analytics must never interrupt portfolio interactions.
  }
};

export const trackPageView = (pagePath: string, pageTitle?: string) => {
  if (!hasGtag()) return;

  try {
    const params = {
      page_path: pagePath,
      page_title: pageTitle || document.title,
      page_location: new URL(pagePath, window.location.origin).href,
    };
    logAnalyticsDebug("page_view", params);
    window.gtag("event", "page_view", params);
  } catch {
    // Analytics must never interrupt navigation.
  }
};
