import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { stopAnchorScroll } from "@/utils/anchorScroll";
import { trackEvent } from "@/utils/analytics";
import { tourSteps } from "./steps";
import { useTourLayout } from "./useTourLayout";
import "./portfolio-tour.css";

const storageKey = "kaushik:portfolio-tour:v1";
type TourStatus = "offered" | "dismissed" | "completed";
type Visit = { key: string; focus: HTMLElement | null; x: number; y: number };
type TourFeatures = { replayTour: (trigger: HTMLElement) => void; previewPath?: string; previewMenu: boolean; tourOpen: boolean };

function seenTour() {
  for (const storage of ["localStorage", "sessionStorage"] as const) {
    try {
      const status = window[storage].getItem(storageKey);
      if (status === "offered" || status === "dismissed" || status === "completed") return true;
    } catch { /* Try the next storage option. */ }
  }
  return false;
}

function rememberTour(status: TourStatus) {
  for (const storage of ["localStorage", "sessionStorage"] as const) {
    try {
      window[storage].setItem(storageKey, status);
      return;
    } catch { /* The current page can still remember the offer in memory. */ }
  }
}

export default function PortfolioTour({ children }: { children: (tour: TourFeatures) => ReactNode }) {
  const location = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const visit = useRef<Visit>();
  const offered = useRef(false);
  const started = useRef(false);
  const [index, setIndex] = useState<number | null>(null);
  const tourOpen = index !== null;
  const step = index !== null && visit.current?.key === location.key ? tourSteps[index] : undefined;
  const previewPath = step?.path !== location.pathname ? step?.path : undefined;
  const previewMenu = step?.id === "navigation";
  const first = index === 0;
  const last = index === tourSteps.length - 1;

  const replayTour = useCallback((trigger?: HTMLElement) => {
    if (visit.current) return;
    trackEvent(trigger ? "tour_replayed" : "tour_offered");
    started.current = false;
    offered.current = true;
    if (!seenTour()) rememberTour("offered");
    stopAnchorScroll();
    visit.current = {
      key: location.key, x: window.scrollX, y: window.scrollY,
      focus: trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null),
    };
    setIndex(0);
  }, [location.key]);

  const endTour = (status: TourStatus, skipped = false) => {
    trackEvent(status === "completed" ? "tour_completed" : skipped ? "tour_skipped" : "tour_dismissed", { step: (index ?? 0) + 1 });
    rememberTour(status);
    setIndex(null);
  };
  const move = (next: number, direction: "forward" | "back") => {
    if (!started.current) {
      started.current = true;
      trackEvent("tour_started");
      trackEvent("tour_step", { step: 1, direction });
    }
    trackEvent("tour_step", { step: next + 1, direction });
    setIndex(next);
  };

  useEffect(() => {
    if (tourOpen || offered.current || seenTour()) return;
    let timer: number | undefined;
    const queueOffer = () => {
      if (timer !== undefined || offered.current || document.readyState !== "complete" || document.hidden ||
        !document.querySelector("#main-content [data-route-heading]")) return;
      timer = window.setTimeout(() => {
        timer = undefined;
        const active = document.activeElement;
        if (offered.current || seenTour() || document.hidden || document.querySelector(".chat-dialog, dialog[open], .nav-menu[open]") ||
          active?.closest("a, button, input, select, textarea, summary, [contenteditable]")) return;
        replayTour();
      }, 500);
    };
    const main = document.getElementById("main-content");
    const content = new MutationObserver(queueOffer);
    if (main) content.observe(main, { childList: true, subtree: true });
    window.addEventListener("load", queueOffer);
    document.addEventListener("visibilitychange", queueOffer);
    queueOffer();
    return () => {
      window.clearTimeout(timer);
      content.disconnect();
      window.removeEventListener("load", queueOffer);
      document.removeEventListener("visibilitychange", queueOffer);
    };
  }, [replayTour, tourOpen]);

  useLayoutEffect(() => {
    const modal = dialog.current;
    if (step && modal) {
      if (!modal.open) modal.showModal();
      if (panel.current) panel.current.scrollTop = 0;
      heading.current?.focus({ preventScroll: true });
    } else if (modal?.open) {
      modal.close();
    }
  }, [step]);

  const missing = useTourLayout(dialog, panel, step, previewPath);

  useLayoutEffect(() => {
    if (step || !visit.current) return;
    const origin = visit.current;
    visit.current = undefined;
    if (origin.key !== location.key) {
      trackEvent("tour_dismissed", { step: (index ?? 0) + 1 });
      rememberTour("dismissed");
      setIndex(null);
      return;
    }
    window.scrollTo({ left: origin.x, top: origin.y, behavior: "instant" });
    const focus = origin.focus?.isConnected && origin.focus !== document.body
      ? origin.focus : document.querySelector<HTMLElement>("#main-content [data-route-heading]");
    (focus ?? document.getElementById("main-content"))?.focus({ preventScroll: true });
  }, [index, location.key, step]);

  return <>
    {children({ replayTour, previewPath, previewMenu, tourOpen })}
    <dialog ref={dialog} className="portfolio-tour" aria-labelledby="portfolio-tour-title" aria-describedby="portfolio-tour-description"
      onCancel={event => { event.preventDefault(); endTour("dismissed"); }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const buttons = [...event.currentTarget.querySelectorAll("button")];
        const start = buttons[0];
        const end = buttons.at(-1);
        if (document.activeElement !== (event.shiftKey ? start : end)) return;
        event.preventDefault();
        (event.shiftKey ? end : start)?.focus();
      }}>
      {step && index !== null && <>
        <div aria-hidden="true" className="portfolio-tour-spotlight" hidden />
        <div ref={panel} className="portfolio-tour-panel" data-step={step.id}>
          <div className="portfolio-tour-top">
            <span className="portfolio-tour-count" aria-hidden="true">{index + 1} / {tourSteps.length}</span>
            <progress className="portfolio-tour-progress" value={index + 1} max={tourSteps.length} aria-label="Portfolio tour progress" />
            <button type="button" className="portfolio-tour-close" aria-label="Close portfolio tour" onClick={() => endTour("dismissed")}>
              <X size={19} aria-hidden="true" />
            </button>
          </div>
          <h2 ref={heading} tabIndex={-1} id="portfolio-tour-title" className="professional-heading portfolio-tour-title">
            <span className="sr-only">Step {index + 1} of {tourSteps.length}. </span>{step.title}
          </h2>
          <div id="portfolio-tour-description" className="portfolio-tour-description">
            <p className={step.compactDescription ? "portfolio-tour-wide-copy" : undefined}>{step.description}</p>
            {step.compactDescription && <p className="portfolio-tour-compact-copy">{step.compactDescription}</p>}
          </div>
          {step.examples && <ul className="portfolio-tour-examples" aria-label="Example questions">
            {step.examples.map(example => <li key={example}>{example}</li>)}
          </ul>}
          {missing && <p className="portfolio-tour-fallback" role="status">The feature preview is unavailable here. You can continue the tour.</p>}
          <div className="portfolio-tour-actions">
            <button type="button" className="portfolio-tour-skip" onClick={() => endTour("dismissed", true)}>Skip tour</button>
            {!first && <button type="button" className="portfolio-tour-back" onClick={() => move(index - 1, "back")}>Back</button>}
            <button type="button" className="action portfolio-tour-next" onClick={() => last ? endTour("completed") : move(index + 1, "forward")}>
              {first ? "Start tour" : last ? "Finish" : "Next"}{!last && <ArrowRight size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </>}
    </dialog>
  </>;
}
