import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { trackPageView } from "@/utils/analytics";

export default function ScrollToTop() {
  const { pathname, search, hash, key, state } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (pathname === "/" && (hash === "#about" || hash === "#FeaturedInSection")) {
      navigate({ pathname, search, hash: "#home" }, { replace: true, state });
      return;
    }
    const fragment = hash.slice(1);
    const target = fragment && document.getElementById(fragment);
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, search, hash, key, state, navigate]);
  useEffect(() => {
    trackPageView(window.location.pathname + search, document.title);
  }, [pathname, search]);
  return null;
}
