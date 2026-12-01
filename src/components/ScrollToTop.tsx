import { useEffect, useRef } from "react";
import { matchPath, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { trackPageView } from "@/utils/analytics";

export default function ScrollToTop() {
  const { pathname, search, hash, key, state } = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigationType();
  const archive = Boolean(matchPath("/projects", pathname));
  const lastPath = useRef(pathname);
  const archivePositions = useRef(new Map<string, { top: number; focusId?: string }>());

  useEffect(() => {
    if (pathname === "/" && (hash === "#about" || hash === "#FeaturedInSection")) {
      navigate({ pathname, search, hash: "#home" }, { replace: true, state });
      return;
    }
    const fragment = hash.slice(1);
    const target = fragment && document.getElementById(fragment);
    const changedPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    const saved = archive && navigation === "POP" ? archivePositions.current.get(key) : undefined;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      window.scrollTo(0, saved?.top ?? 0);
      const previousLink = saved?.focusId ? document.getElementById(saved.focusId) : null;
      const heading = changedPage ? document.querySelector<HTMLElement>("[data-route-heading]") : null;
      (previousLink ?? heading)?.focus({ preventScroll: true });
    }
  }, [pathname, search, hash, key, state, navigate, navigation, archive]);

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
    };
  }, [archive, key]);

  useEffect(() => {
    let current = true;
    // Route effects update the title in the same commit.
    queueMicrotask(() => {
      if (current) trackPageView(window.location.pathname + search, document.title);
    });
    return () => { current = false; };
  }, [pathname, search]);
  return null;
}
