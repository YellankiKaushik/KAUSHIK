import { useEffect, useRef, useSyncExternalStore } from "react";
import { matchPath, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { analyticsAllowed, subscribeAnalytics, trackPageView } from "@/utils/analytics";
import { focusAnchor, stopAnchorScroll } from "@/utils/anchorScroll";

type ArchivePosition = { top: number; focusId?: string };
const eventReturnKey = "kaushik:event-return";

function lastEventPosition(key: string): ArchivePosition | undefined {
  try {
    const saved = JSON.parse(sessionStorage.getItem(eventReturnKey) ?? "null");
    if (saved?.key === key && typeof saved.position?.top === "number") return saved.position;
  } catch {
    // The current tab can still restore from memory if storage is unavailable.
  }
}

export default function ScrollToTop() {
  const { pathname, search, hash, key, state } = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigationType();
  const measuring = useSyncExternalStore(subscribeAnalytics, analyticsAllowed, () => false);
  const eventArchive = Boolean(matchPath("/events", pathname));
  const archive = eventArchive || Boolean(matchPath("/projects", pathname));
  const lastPath = useRef(pathname);
  const legacyRedirect = useRef(false);
  const archivePositions = useRef(new Map<string, ArchivePosition>());

  useEffect(() => {
    if (pathname === "/" && hash === "#writing") {
      navigate({ pathname: "/writing", search }, { replace: true, state });
      return;
    }
    if (pathname === "/" && (hash === "#about" || hash === "#FeaturedInSection")) {
      legacyRedirect.current = true;
      navigate({ pathname, search, hash: "#home" }, { replace: true, state });
      return;
    }
    const fragment = hash.slice(1);
    const target = fragment && document.getElementById(fragment);
    const changedPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    const intentional = !legacyRedirect.current && !changedPage && navigation !== "POP" && pathname === "/";
    legacyRedirect.current = false;
    const saved = archive && navigation === "POP" ? archivePositions.current.get(key) ?? (eventArchive && changedPage ? lastEventPosition(key) : undefined) : undefined;
    if (archive && !changedPage && !target && !saved) return;
    if (target) {
      focusAnchor(target, intentional);
    } else {
      stopAnchorScroll();
      window.scrollTo({ top: saved?.top ?? 0, behavior: "instant" });
      const previousLink = saved?.focusId ? document.getElementById(saved.focusId) : null;
      const heading = changedPage ? document.querySelector<HTMLElement>("[data-route-heading]") : null;
      (previousLink ?? heading)?.focus({ preventScroll: true });
    }
  }, [pathname, search, hash, key, state, navigate, navigation, archive, eventArchive]);
  useEffect(() => stopAnchorScroll, []);

  useEffect(() => {
    if (!archive) return;
    const position = archivePositions.current.get(key) ?? { top: window.scrollY };
    archivePositions.current.set(key, position);
    const savePosition = () => { position.top = window.scrollY; };
    const saveFocus = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement && event.target.id.startsWith("archive-")) position.focusId = event.target.id;
    };
    window.addEventListener("scroll", savePosition, { passive: true });
    document.addEventListener("focusin", saveFocus);
    return () => {
      window.removeEventListener("scroll", savePosition);
      document.removeEventListener("focusin", saveFocus);
      if (eventArchive && position.focusId) {
        try { sessionStorage.setItem(eventReturnKey, JSON.stringify({ key, position })); } catch { /* storage is optional */ }
      }
    };
  }, [archive, eventArchive, key]);

  useEffect(() => {
    if (!measuring || (pathname === "/" && hash === "#writing")) return;
    let current = true;
    queueMicrotask(() => {
      if (current) trackPageView(window.location.pathname);
    });
    return () => { current = false; };
  }, [measuring, pathname, hash]);
  return null;
}
