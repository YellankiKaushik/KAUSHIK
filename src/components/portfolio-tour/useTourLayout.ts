import { useLayoutEffect, useState, type RefObject } from "react";
import type { TourStep } from "./steps";

type Bounds = { left: number; top: number; right: number; bottom: number };
const margin = 12;
const gap = 12;
const halo = 5;
const minimumPanelHeight = 160;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function viewportBounds(): Bounds {
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  return {
    left: left + margin, top: top + margin,
    right: left + (viewport?.width ?? document.documentElement.clientWidth) - margin,
    bottom: top + (viewport?.height ?? window.innerHeight) - margin,
  };
}

function beside(target: Bounds, view: Bounds, width: number, height: number) {
  const alignedLeft = clamp((target.left + target.right - width) / 2, view.left, view.right - width);
  const alignedTop = clamp(target.top, view.top, Math.max(view.top, view.bottom - height));
  const options = [
    { left: alignedLeft, top: target.bottom + gap, space: view.bottom - target.bottom - gap },
    { left: alignedLeft, top: Math.max(view.top, target.top - gap - height), space: target.top - gap - view.top },
  ];
  if (view.right - target.right >= width + gap) {
    options.push({ left: target.right + gap, top: alignedTop, space: view.bottom - alignedTop });
  }
  if (target.left - view.left >= width + gap) {
    options.push({ left: target.left - gap - width, top: alignedTop, space: view.bottom - alignedTop });
  }
  return options.find(option => option.space >= height) ??
    options.sort((a, b) => b.space - a.space).find(option => option.space >= minimumPanelHeight);
}

function setPixels(element: HTMLElement, properties: Record<string, number>) {
  for (const [name, value] of Object.entries(properties)) {
    const pixels = `${Math.round(value * 10) / 10}px`;
    if (element.style.getPropertyValue(name) !== pixels) element.style.setProperty(name, pixels);
  }
}

export function useTourLayout(
  dialogRef: RefObject<HTMLDialogElement>, panelRef: RefObject<HTMLElement>,
  step: TourStep | undefined, previewPath: string | undefined,
) {
  const [missingStep, setMissingStep] = useState<string>();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const panel = panelRef.current;
    const spotlight = dialog?.querySelector<HTMLElement>(".portfolio-tour-spotlight");
    if (!step || !dialog || !panel || !spotlight) return;

    let frame = 0;
    let highlighted = false;
    let gaveUp = false;
    const aligned = new WeakSet<HTMLElement>();

    const measure = () => {
      frame = 0;
      const view = viewportBounds();
      setPixels(panel, { "--tour-width": view.right - view.left });
      const width = panel.offsetWidth;
      const height = Math.min(panel.scrollHeight + panel.offsetHeight - panel.clientHeight, view.bottom - view.top);
      const page = document.getElementById(previewPath ? "portfolio-tour-preview" : "main-content");

      for (const target of step.targets ?? []) {
        const element = (target.scope === "page" ? page : document)?.querySelector<HTMLElement>(target.selector);
        if (!element?.getClientRects().length || getComputedStyle(element).visibility !== "visible") continue;

        const rect = element.getBoundingClientRect();
        const topEdge = target.fixed ? view.top - margin : Math.max(view.top - margin,
          document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0);
        const bounds = {
          left: Math.max(view.left - margin, rect.left - halo), top: Math.max(topEdge, rect.top - halo),
          right: Math.min(view.right + margin, rect.right + halo), bottom: Math.min(view.bottom + margin, rect.bottom + halo),
        };
        const visible = rect.width > 0 && rect.height > 0 && rect.top >= topEdge - 1 && rect.bottom <= view.bottom + margin + 1;
        const position = visible && beside(bounds, view, width, height);

        if (!position && !target.fixed && !aligned.has(element) && rect.height < view.bottom - topEdge) {
          aligned.add(element);
          const before = window.scrollY;
          window.scrollBy({ top: rect.top - topEdge - margin, behavior: "instant" });
          if (window.scrollY !== before) {
            schedule();
            break;
          }
        }
        if (!position) continue;

        setPixels(spotlight, { left: bounds.left, top: bounds.top, width: bounds.right - bounds.left, height: bounds.bottom - bounds.top });
        setPixels(panel, { left: position.left, top: position.top, "max-height": position.space });
        spotlight.hidden = false;
        highlighted = true;
        if (gaveUp) setMissingStep(undefined);
        return;
      }

      highlighted = false;
      spotlight.hidden = true;
      setPixels(panel, {
        left: (view.left + view.right - width) / 2, top: (view.top + view.bottom - height) / 2,
        "max-height": view.bottom - view.top,
      });
      if (gaveUp) setMissingStep(step.id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const size = new ResizeObserver(schedule);
    size.observe(panel);
    size.observe(document.body);

    const content = new MutationObserver(schedule);
    const root = document.getElementById("root");
    if (root) content.observe(root, { subtree: true, childList: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    document.addEventListener("animationend", schedule);
    setMissingStep(undefined);
    const timeout = window.setTimeout(() => {
      gaveUp = Boolean(step.targets);
      if (gaveUp && !highlighted) schedule();
    }, 1500);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      size.disconnect();
      content.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
      document.removeEventListener("animationend", schedule);
    };
  }, [dialogRef, panelRef, previewPath, step]);

  return Boolean(step && step.id === missingStep);
}
