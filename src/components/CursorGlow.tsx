import { useEffect, useRef } from "react";

const CursorGlow = () => {
  const layerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const glow = glowRef.current;
    if (!layer || !glow) return;

    const preference = window.matchMedia(
      "(any-pointer: fine) and (any-hover: hover) and (prefers-reduced-motion: no-preference)"
    );
    let target: { x: number; y: number } | null = null;
    let position: { x: number; y: number } | null = null;
    let card: HTMLElement | null = null;
    let frame: number | null = null;
    let refreshCard = false;

    const clearCard = () => {
      if (!card) return;
      card.removeAttribute("data-pointer-lit");
      card.style.removeProperty("--card-light-x");
      card.style.removeProperty("--card-light-y");
      card = null;
    };

    const reset = () => {
      target = null;
      position = null;
      refreshCard = false;
      layer.removeAttribute("data-active");
      clearCard();
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
    };

    const paint = () => {
      frame = null;
      if (!target) return;

      if (refreshCard) {
        refreshCard = false;
        const hit = document.elementFromPoint(target.x, target.y);
        const nextCard = hit?.closest<HTMLElement>(".glass-card.hover-glow, [data-spotlight-surface]") ?? null;
        if (nextCard !== card) {
          clearCard();
          card = nextCard;
        }
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--card-light-x", `${target.x - rect.left}px`);
          card.style.setProperty("--card-light-y", `${target.y - rect.top}px`);
          card.setAttribute("data-pointer-lit", "");
        }
      }

      position ??= { ...target };
      const dx = target.x - position.x;
      const dy = target.y - position.y;
      const moving = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5;
      position.x = moving ? position.x + dx * 0.24 : target.x;
      position.y = moving ? position.y + dy * 0.24 : target.y;
      glow.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
      if (!layer.hasAttribute("data-active")) layer.setAttribute("data-active", "");
      if (moving) frame = window.requestAnimationFrame(paint);
    };

    const schedulePaint = () => {
      if (!target) return;
      refreshCard = true;
      if (frame === null) frame = window.requestAnimationFrame(paint);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        reset();
        return;
      }
      target = { x: event.clientX, y: event.clientY };
      schedulePaint();
    };

    const leaveWindow = (event: PointerEvent) => {
      if (event.relatedTarget === null) reset();
    };

    const handleVisibility = () => {
      if (document.hidden) reset();
    };

    const addListeners = () => {
      document.addEventListener("visibilitychange", handleVisibility);
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerout", leaveWindow, { passive: true });
      window.addEventListener("pointercancel", reset);
      window.addEventListener("blur", reset);
      window.addEventListener("scroll", schedulePaint, { capture: true, passive: true });
      window.addEventListener("resize", schedulePaint);
    };

    const removeListeners = () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leaveWindow);
      window.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", schedulePaint, true);
      window.removeEventListener("resize", schedulePaint);
      reset();
    };

    const syncPreference = () => {
      if (preference.matches) addListeners();
      else removeListeners();
    };

    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => {
      preference.removeEventListener("change", syncPreference);
      removeListeners();
    };
  }, []);

  return (
    <div ref={layerRef} className="ambient-spotlight" aria-hidden="true">
      <div ref={glowRef} className="ambient-spotlight__light" />
    </div>
  );
};

export default CursorGlow;
