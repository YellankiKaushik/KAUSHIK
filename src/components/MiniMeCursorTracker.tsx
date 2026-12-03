import { useEffect, useRef } from "react";
import atlas from "@/assets/minime/minime-idle-walk.webp";
import { advanceMiniMe, miniMe, miniMeBounds, miniMeTarget, parkMiniMe,
  type MiniMeMotion, type MiniMeTarget } from "@/utils/miniMeMotion";
import "./miniMe.css";

const sensitive = ".site-header, .scroll-index, .chat-widget, [role='dialog'], [role='menu'], [role='tooltip'], " +
  "button, input, textarea, select, [contenteditable='true']";
const atlasCount = miniMe.idle.count + miniMe.walk.count;

export default function MiniMeCursorTracker() {
  const sprite = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const layer = sprite.current;
    const strip = image.current;
    if (!layer || !strip) return;

    const finePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const size = () => (window.visualViewport?.scale ?? 1) === 1
      ? miniMeBounds(document.documentElement.clientWidth, document.documentElement.clientHeight) : null;
    let bounds = size();
    let motion: MiniMeMotion | undefined;
    let cursor: { x: number; y: number } | undefined;
    let target: MiniMeTarget | null = null;
    let frame: number | undefined;
    let idleTimer: number | undefined;
    let previous: number | undefined;
    let animationStart: number | undefined;
    let currentCell = -1;
    let asset: "unloaded" | "loading" | "ready" | "failed" = "unloaded";
    let disposed = false;
    let displayed = "";

    const stop = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
      frame = idleTimer = previous = animationStart = undefined;
      target = null;
      cursor = undefined;
      layer.hidden = true;
      if (motion && bounds) motion = parkMiniMe(motion.position, bounds, motion.facing);
      if (asset === "failed") asset = "unloaded";
    };

    const drawPosition = (state: MiniMeMotion) => {
      const x = Math.round(state.position.x - miniMe.height * miniMe.aspectRatio / 2);
      const y = Math.round(state.position.y - miniMe.height / 2);
      const transform = `translate3d(${x}px, ${y}px, 0) scaleX(${state.facing})`;
      if (transform !== displayed) {
        layer.style.transform = transform;
        displayed = transform;
      }
    };

    const schedule = () => {
      clearTimeout(idleTimer);
      idleTimer = undefined;
      if (frame === undefined && asset === "ready" && target && !document.hidden) frame = requestAnimationFrame(tick);
    };

    function tick(now: number) {
      frame = undefined;
      if (!target || !bounds || document.hidden) { stop(); return; }

      if (!motion) motion = parkMiniMe(target.position, bounds, target.side === -1 ? 1 : -1);
      const last = motion;
      motion = advanceMiniMe(last, target.position, bounds, previous === undefined ? 1 / 60 : (now - previous) / 1000);
      if (previous === undefined || motion !== last || layer.hidden) drawPosition(motion);
      const mode = motion.walking ? "walk" : "idle";
      if (animationStart === undefined || layer.dataset.motion !== mode) {
        animationStart = now;
        layer.dataset.motion = mode;
      }
      const sequence = motion.walking ? miniMe.walk : miniMe.idle;
      const steps = Math.floor((now - animationStart) / sequence.interval);
      const cell = sequence.first + steps % sequence.count;
      if (cell !== currentCell) {
        currentCell = cell;
        strip.style.transform = `translateX(${-cell * 100 / atlasCount}%)`;
        layer.dataset.frame = String(cell - sequence.first + 1);
      }
      if (layer.hidden) layer.hidden = false;

      if (motion.walking) {
        previous = now;
        schedule();
      } else {
        previous = undefined;
        idleTimer = window.setTimeout(schedule, Math.max(1, animationStart + (steps + 1) * sequence.interval - now));
      }
    }

    const loadAtlas = async () => {
      asset = "loading";
      try {
        strip.src = atlas;
        await strip.decode();
        if (disposed) return;
        if (strip.naturalWidth !== 890 || strip.naturalHeight !== 128) throw new Error("Unexpected MiniMe frame dimensions");
        asset = "ready";
        schedule();
      } catch {
        if (disposed) return;
        asset = target ? "failed" : "unloaded";
        strip.removeAttribute("src");
      }
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.buttons !== 0 || !bounds || document.hidden ||
        (!cursor && (!finePointer.matches || reduced.matches || !document.hasFocus())) ||
        (event.target instanceof Element && event.target.closest(sensitive))) {
        if (cursor) stop();
        return;
      }
      const { clientX: x, clientY: y } = event;
      if (cursor?.x === x && cursor?.y === y) return;
      const side = target?.side ?? (motion && motion.position.x > x ? 1 : -1);
      target = miniMeTarget({ x, y }, bounds, side);
      if (!target) { stop(); return; }
      cursor = { x, y };
      if (asset === "unloaded") void loadAtlas();
      else schedule();
    };

    const leave = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.relatedTarget === null) stop();
    };
    const checkEligibility = () => { if (!finePointer.matches || reduced.matches) stop(); };
    const resize = () => {
      bounds = size();
      if (!bounds) { stop(); return; }
      if (motion) {
        motion = parkMiniMe(motion.position, bounds, motion.facing);
        drawPosition(motion);
      }
      if (cursor && target) {
        target = miniMeTarget(cursor, bounds, target.side);
        schedule();
      }
    };
    const events = new AbortController();
    const options = { capture: true, passive: true, signal: events.signal };
    window.addEventListener("pointermove", follow, options);
    window.addEventListener("pointerdown", stop, options);
    window.addEventListener("pointerout", leave, options);
    window.addEventListener("pointercancel", stop, options);
    window.addEventListener("blur", stop, { signal: events.signal });
    window.addEventListener("pagehide", stop, { signal: events.signal });
    window.addEventListener("resize", resize, { signal: events.signal });
    window.visualViewport?.addEventListener("resize", resize, { signal: events.signal });
    document.addEventListener("visibilitychange", stop, { signal: events.signal });
    reduced.addEventListener("change", checkEligibility, { signal: events.signal });
    finePointer.addEventListener("change", checkEligibility, { signal: events.signal });
    return () => {
      disposed = true;
      events.abort();
      stop();
      strip.removeAttribute("src");
    };
  }, []);

  return <div ref={sprite} className="minime-sprite" aria-hidden="true" hidden
    style={{ width: miniMe.height * miniMe.aspectRatio, height: miniMe.height }}>
    <img ref={image} alt="" draggable={false} decoding="async" width={890} height={128} />
  </div>;
}
