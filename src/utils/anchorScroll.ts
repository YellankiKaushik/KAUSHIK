let clearIntent: (() => void) | undefined;

export function stopAnchorScroll() {
  if (!clearIntent) return;
  clearIntent();
  window.scrollTo({ top: window.scrollY, behavior: "instant" });
}

export function focusAnchor(target: HTMLElement, intentional: boolean) {
  stopAnchorScroll();
  target.focus({ preventScroll: true });
  const smooth = intentional && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
  if (!smooth) return;

  const cleanup = () => {
    window.removeEventListener("scrollend", cleanup);
    window.removeEventListener("wheel", stopAnchorScroll);
    window.removeEventListener("touchstart", stopAnchorScroll);
    window.removeEventListener("pointerdown", stopAnchorScroll);
    window.removeEventListener("keydown", onKey);
    clearIntent = undefined;
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) stopAnchorScroll();
  };
  clearIntent = cleanup;
  window.addEventListener("scrollend", cleanup, { once: true });
  window.addEventListener("wheel", stopAnchorScroll, { passive: true });
  window.addEventListener("touchstart", stopAnchorScroll, { passive: true });
  window.addEventListener("pointerdown", stopAnchorScroll, { passive: true });
  window.addEventListener("keydown", onKey);
}
