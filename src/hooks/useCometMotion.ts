import { useEffect, useState } from "react";
import { trackEvent } from "@/utils/analytics";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const preferenceKey = "kaushik:comet-paused:v1";

function readPause() {
  try { return window.localStorage.getItem(preferenceKey) === "true"; }
  catch { return false; }
}

export function useCometMotion() {
  const [paused, setPaused] = useState(readPause);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" &&
    window.matchMedia(reducedMotionQuery).matches);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(reducedMotionQuery);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const toggle = () => {
    if (unavailable || reduced) return;
    setPaused(!paused);
    trackEvent("comet_motion", { action: paused ? "play" : "pause" });
    try { window.localStorage.setItem(preferenceKey, String(!paused)); }
    catch { /* The current tab can still control motion. */ }
  };
  return { enabled: !paused && !reduced && !unavailable, canToggle: !reduced && !unavailable, toggle, setUnavailable };
}

export type CometMotion = ReturnType<typeof useCometMotion>;
