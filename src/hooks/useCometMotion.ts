import { useEffect, useState } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function useCometMotion() {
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

  return { enabled: !reduced && !unavailable, setUnavailable };
}
