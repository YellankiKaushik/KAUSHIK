import { useEffect, useRef } from "react";
import { analyticsConsentEpoch, trackEvent } from "@/utils/analytics";

export function useSearchMeasurement(event: "project_archive_search" | "event_archive_search" | "signal_daily_interaction") {
  const timeout = useRef<number>();
  useEffect(() => () => window.clearTimeout(timeout.current), []);
  return (hasQuery: boolean) => {
    window.clearTimeout(timeout.current);
    const consentAtInput = analyticsConsentEpoch();
    if (consentAtInput === undefined) return;
    timeout.current = window.setTimeout(() => {
      if (consentAtInput === analyticsConsentEpoch()) {
        trackEvent(event, { action: hasQuery ? "active" : "cleared" });
      }
    }, 500);
  };
}
