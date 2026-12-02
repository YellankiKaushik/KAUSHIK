import { useEffect, useState } from "react";

const preferenceKey = "kaushik:comet-motion";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function isPaused(): boolean {
  try {
    return window.localStorage.getItem(preferenceKey) === "paused";
  } catch {
    return false;
  }
}

export function useCometMotion() {
  const [paused, setPaused] = useState(isPaused);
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
    const next = !paused;
    setPaused(next);
    try {
      if (next) window.localStorage.setItem(preferenceKey, "paused");
      else window.localStorage.removeItem(preferenceKey);
    } catch {
      // Keep the current tab's explicit preference when storage is unavailable.
    }
  };

  return { enabled: !paused && !reduced && !unavailable, reduced, unavailable, toggle, setUnavailable };
}

export type CometMotion = ReturnType<typeof useCometMotion>;
