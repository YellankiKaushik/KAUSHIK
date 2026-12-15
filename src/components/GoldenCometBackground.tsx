import { useEffect, useRef } from "react";
import type { CometMotion } from "@/hooks/useCometMotion";
import type { createCometAnimation } from "@/utils/goldenCometAnimation";

export default function GoldenCometBackground({ motion: { enabled, setUnavailable } }: { motion: CometMotion }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<ReturnType<typeof createCometAnimation>>();

  useEffect(() => () => {
    animation.current?.dispose();
    animation.current = undefined;
  }, []);

  useEffect(() => {
    if (animation.current) {
      animation.current.setEnabled(enabled);
      return;
    }
    if (!enabled) return;

    let canceled = false;
    let cancelIdle: (() => void) | undefined;
    const boot = async () => {
      try {
        const { createCometAnimation } = await import("@/utils/goldenCometAnimation");
        if (canceled || !canvas.current) return;
        animation.current = createCometAnimation(canvas.current, () => setUnavailable(true));
        animation.current.setEnabled(true);
      } catch {
        if (!canceled) setUnavailable(true);
      }
    };
    const defer = () => {
      if (document.hidden || cancelIdle) return;
      const run = () => {
        cancelIdle = undefined;
        if (!document.hidden) {
          document.removeEventListener("visibilitychange", defer);
          void boot();
        }
      };
      if (typeof window.requestIdleCallback === "function") {
        const idle = window.requestIdleCallback(run, { timeout: 500 });
        cancelIdle = () => window.cancelIdleCallback(idle);
      } else {
        const timeout = window.setTimeout(run, 0);
        cancelIdle = () => window.clearTimeout(timeout);
      }
    };
    const ready = () => {
      document.addEventListener("visibilitychange", defer);
      defer();
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => {
      canceled = true;
      cancelIdle?.();
      window.removeEventListener("load", ready);
      document.removeEventListener("visibilitychange", defer);
    };
  }, [enabled, setUnavailable]);

  return <canvas ref={canvas} className="golden-comet-background" aria-hidden="true" width={1} height={1} />;
}
