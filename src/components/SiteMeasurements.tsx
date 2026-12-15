import { useEffect, useRef, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { analyticsAllowed, subscribeAnalytics, trackEvent } from "@/utils/analytics";
import { sections } from "@/utils/analyticsPolicy";

export default function SiteMeasurements({ tourOpen }: { tourOpen: boolean }) {
  const { pathname } = useLocation();
  const observeSections = useRef<() => void>();
  const enabled = useSyncExternalStore(subscribeAnalytics, analyticsAllowed, () => false);
  useEffect(() => {
    if (!enabled) return;
    const duringTour = () => Boolean(document.querySelector(".portfolio-tour[open]"));
    const visible = () => document.visibilityState === "visible" && !duringTour();
    const sectionNames = new Set<string>(sections);
    const seen = new Set<string>();
    const scrollMilestones = [25, 50, 75, 90];
    const scrollPercent = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      return distance > 0 ? window.scrollY / distance * 100 : 0;
    };
    const startingDepth = scrollPercent();
    const milestones = new Set(scrollMilestones.filter(percent => percent <= startingDepth));
    let frame = 0;
    let elapsed = 0;
    let previous = performance.now();
    let previousVisible = visible();

    const engagement = () => {
      const now = performance.now();
      const active = visible();
      if (active && previousVisible) elapsed += Math.min(now - previous, 1_500);
      previous = now;
      previousVisible = active;
      if (!active) return;
      for (const seconds of [15, 30, 60, 120]) {
        if (elapsed < seconds * 1000 || seen.has(`time-${seconds}`)) continue;
        seen.add(`time-${seconds}`);
        trackEvent("visible_engagement", { seconds });
      }
    };
    const timer = window.setInterval(engagement, 1000);
    document.addEventListener("visibilitychange", engagement);
    const scroll = () => {
      if (frame || !visible()) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!visible()) return;
        const depth = scrollPercent();
        for (const percent of scrollMilestones) {
          if (depth < percent || milestones.has(percent)) continue;
          milestones.add(percent);
          trackEvent("scroll_depth", { percent });
        }
      });
    };
    window.addEventListener("scroll", scroll, { passive: true });
    const observer = pathname === "/" && typeof IntersectionObserver === "function"
      ? new IntersectionObserver(entries => {
        if (!visible()) return;
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || seen.has(target.id)) continue;
          seen.add(target.id);
          trackEvent("section_view", { section: target.id });
        }
      }, { rootMargin: "-75px 0px -60px" }) : undefined;
    observeSections.current = () => {
      observer?.disconnect();
      for (const name of sections) {
        const section = document.getElementById(name);
        if (section && !section.closest("#portfolio-tour-preview") && !seen.has(name)) observer?.observe(section);
      }
    };
    observeSections.current();
    const sectionLink = (event: MouseEvent) => {
      if (!visible() || !(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (anchor?.origin !== window.location.origin || anchor.pathname !== import.meta.env.BASE_URL) return;
      const section = anchor.hash.slice(1);
      if (sectionNames.has(section)) trackEvent("section_link_click", { section });
    };
    document.addEventListener("click", sectionLink);
    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      observeSections.current = undefined;
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", engagement);
      document.removeEventListener("click", sectionLink);
    };
  }, [enabled, pathname]);

  // Restore section observation after a tour without resetting route milestones.
  useEffect(() => {
    if (!tourOpen) observeSections.current?.();
  }, [tourOpen]);
  return null;
}
