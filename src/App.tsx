import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Link, Routes, Route, useMatch } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import PortfolioChatbot from "@/components/PortfolioChatbot";
import GoldenCometBackground from "@/components/GoldenCometBackground";
import { useCometMotion } from "@/hooks/useCometMotion";
import ScrollToTop from "./components/ScrollToTop";
import { loadRoute, prefetchRoute, type routeChunks } from "./routeChunks";
import { setPageSeo } from "@/utils/seo";

function RouteUnavailable() {
  useEffect(() => setPageSeo("Page unavailable | Kaushik Yellanki", "This portfolio page could not be loaded.", null), []);
  return <section className="wrap reading-page reading-width">
    <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>Page unavailable</h1>
    <p className="copy">Try reloading this page, or return to the portfolio.</p>
    <div className="actions">
      <button type="button" className="action" onClick={() => window.location.reload()}>Reload page</button>
      <Link className="text-link" to="/">Return to portfolio</Link>
    </div>
  </section>;
}

const deferred = (name: keyof typeof routeChunks) => lazy(() =>
  loadRoute(name).catch(() => ({ default: RouteUnavailable })));
const ProjectsArchive = deferred("archive");
const ProjectDetail = deferred("project");
const EventsArchive = deferred("events");
const EventDetail = deferred("event");
const ExperienceOverview = deferred("experienceOverview");
const ExperienceDetail = deferred("experience");
const ChallengeOverview = deferred("challengeOverview");
const ChallengeDetail = deferred("challenge");
const NewsletterPage = deferred("newsletter");
const WritingPage = deferred("writing");

const MiniMe = lazy(() => import("@/components/MiniMeCursorTracker").catch(() => ({ default: () => null })));

function MiniMeAfterLoad() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) return;
    const finePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const enable = () => {
      if (document.readyState === "complete" && finePointer.matches && !reduced.matches) setReady(true);
    };
    window.addEventListener("load", enable, { once: true });
    finePointer.addEventListener("change", enable);
    reduced.addEventListener("change", enable);
    enable();
    return () => {
      window.removeEventListener("load", enable);
      finePointer.removeEventListener("change", enable);
      reduced.removeEventListener("change", enable);
    };
  }, [ready]);

  return ready ? <Suspense fallback={null}><MiniMe /></Suspense> : null;
}

function RoutePrefetch() {
  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    const onIntent = (event: Event) => {
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.origin !== location.origin || !link.pathname.startsWith(base)) return;
      prefetchRoute("/" + link.pathname.slice(base.length));
    };
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);
    document.addEventListener("touchstart", onIntent, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("focusin", onIntent);
      document.removeEventListener("touchstart", onIntent);
    };
  }, []);
  return null;
}

export function PortfolioPages() {
  const home = useMatch("/");
  const newsletter = useMatch("/newsletter/*");
  const archive = useMatch("/projects");
  const eventsArchive = useMatch("/events");
  const writing = useMatch("/writing");

  return <>
    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<p className="wrap reading-page meta" role="status">Loading portfolio page…</p>}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/newsletter" element={<NewsletterPage />} />
        <Route path="/newsletter/:slug" element={<NewsletterPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/projects" element={<ProjectsArchive />} />
        <Route path="/project/:slug" element={<ProjectDetail />} />
        <Route path="/events" element={<EventsArchive />} />
        <Route path="/event/:slug" element={<EventDetail />} />
        <Route path="/experience" element={<ExperienceOverview />} />
        <Route path="/experience/challenge-participation" element={<ChallengeOverview />} />
        <Route path="/experience/:slug" element={<ExperienceDetail />} />
        <Route path="/challenges/:slug" element={<ChallengeDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScrollToTop />
      </Suspense>
    </main>
    <SiteFooter contact={home ? "full" : newsletter || archive || eventsArchive || writing ? undefined : "compact"} />
  </>;
}

const App = () => {
  const cometMotion = useCometMotion();
  return <>
      <GoldenCometBackground enabled={cometMotion.enabled} setUnavailable={cometMotion.setUnavailable} />
      <MiniMeAfterLoad />
      <Toaster />
      <Sonner />

      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <RoutePrefetch />
        <Navigation cometMotion={cometMotion} />
        <PortfolioPages />
        <PortfolioChatbot />
      </BrowserRouter>
  </>;
};

export default App;
