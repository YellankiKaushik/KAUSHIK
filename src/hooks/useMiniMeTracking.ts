import { useEffect, useState } from "react";
import { trackEvent } from "@/utils/analytics";

const preferenceKey = "kaushik:minime-motion";
const pointerQuery = "(any-hover: hover) and (any-pointer: fine)";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function readPause() {
  try {
    return window.localStorage.getItem(preferenceKey) === "paused";
  } catch {
    return false;
  }
}

export function useMiniMeTracking() {
  const [paused, setPaused] = useState(readPause);
  const [finePointer, setFinePointer] = useState(() => typeof window !== "undefined" && window.matchMedia(pointerQuery).matches);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia(reducedMotionQuery).matches);

  useEffect(() => {
    const pointer = window.matchMedia(pointerQuery);
    const motion = window.matchMedia(reducedMotionQuery);
    const update = () => {
      setFinePointer(pointer.matches);
      setReduced(motion.matches);
    };
    const sync = (event: StorageEvent) => {
      if (event.key !== preferenceKey && event.key !== null) return;
      try {
        if (event.storageArea === window.localStorage) setPaused(readPause());
      } catch {
        // Keep the current tab's preference when storage access is blocked.
      }
    };
    update();
    pointer.addEventListener("change", update);
    motion.addEventListener("change", update);
    window.addEventListener("storage", sync);
    return () => {
      pointer.removeEventListener("change", update);
      motion.removeEventListener("change", update);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = () => {
    if (reduced || !finePointer) return;
    const next = !paused;
    setPaused(next);
    trackEvent("minime_motion", { action: next ? "pause" : "play" });
    try {
      if (next) window.localStorage.setItem(preferenceKey, "paused");
      else window.localStorage.removeItem(preferenceKey);
    } catch {
      // The current tab can still pause and resume.
    }
  };

  return { paused, reduced, finePointer, enabled: !paused && finePointer && !reduced, toggle };
}

export type MiniMeTracking = ReturnType<typeof useMiniMeTracking>;
