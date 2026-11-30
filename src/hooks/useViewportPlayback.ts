import { useEffect, useRef, useState } from "react";

export function useViewportPlayback<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateVisibility = () => setPageVisible(!document.hidden);
    const updatePreference = () => setReducedMotion(preference.matches);
    const target = ref.current;
    const observer = target && new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.12);
    }, { threshold: 0.12 });

    if (target && observer) observer.observe(target);
    document.addEventListener("visibilitychange", updateVisibility);
    preference.addEventListener("change", updatePreference);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  return { ref, active: inView && pageVisible, reducedMotion };
}
