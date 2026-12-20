import { Toaster as Sonner } from "@/components/ui/sonner";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Link, Routes, Route, useLocation, useMatch } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteMeasurements from "@/components/SiteMeasurements";
import PortfolioChatbot from "@/components/PortfolioChatbot";
import PortfolioTour from "@/components/portfolio-tour/PortfolioTour";
import GoldenCometBackground from "@/components/GoldenCometBackground";
import { useMiniMeTracking } from "@/hooks/useMiniMeTracking";
import { useCometMotion, type CometMotion } from "@/hooks/useCometMotion";
import ScrollToTop from "./components/ScrollToTop";
import { loadRoute, prefetchRoute, type routeChunks } from "./routeChunks";
import { PageSeoEnabled, usePageSeo } from "@/utils/seo";
import RouteErrorBoundary from "@/components/RouteErrorBoundary";

function RouteUnavailable() {
  usePageSeo("Page unavailable | Kaushik Yellanki", "This portfolio page could not be loaded.", null);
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
  const [ready, setReady] = useState(() => document.readyState === "complete");
  useEffect(() => {
    const enable = () => setReady(true);
    if (document.readyState === "complete") enable();
    else window.addEventListener("load", enable, { once: true });
    return () => window.removeEventListener("load", enable);
  }, []);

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

function PortfolioRoutes({ previewPath }: { previewPath?: string }) {
  return <Routes location={previewPath}>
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
  </Routes>;
}

type PortfolioPagesProps = { previewPath?: string; replayTour?: (trigger: HTMLElement) => void; cometMotion?: CometMotion };

export function PortfolioPages({ previewPath, replayTour, cometMotion }: PortfolioPagesProps = {}) {
  const { pathname } = useLocation();
  const home = useMatch("/");
  const newsletter = useMatch("/newsletter/*");
  const archive = useMatch("/projects");
  const eventsArchive = useMatch("/events");
  const writing = useMatch("/writing");

  return <>
    <main id="main-content" tabIndex={-1} hidden={Boolean(previewPath)}>
      <RouteErrorBoundary resetKey={pathname} fallback={<RouteUnavailable />}>
      <Suspense fallback={<p className="wrap reading-page meta" role="status">Loading portfolio page…</p>}>
        <PortfolioRoutes />
        <ScrollToTop />
      </Suspense>
      </RouteErrorBoundary>
    </main>
    {/* Keep the actual route mounted so its state survives the temporary preview. */}
    {previewPath && <main id="portfolio-tour-preview" data-clarity-mask="true">
      <PageSeoEnabled.Provider value={false}>
        <RouteErrorBoundary resetKey={previewPath} fallback={<p className="wrap reading-page meta" role="status">Preview unavailable. Continue or close the tour.</p>}>
        <Suspense fallback={<p className="wrap reading-page meta">Loading portfolio page…</p>}>
          <PortfolioRoutes previewPath={previewPath} />
        </Suspense>
        </RouteErrorBoundary>
      </PageSeoEnabled.Provider>
    </main>}
    <SiteFooter replayTour={replayTour} cometMotion={cometMotion} contact={home ? "full" : newsletter || archive || eventsArchive || writing ? undefined : "compact"} />
  </>;
}

const App = () => {
  const miniMeTracking = useMiniMeTracking();
  const cometMotion = useCometMotion();
  return <>
      <GoldenCometBackground motion={cometMotion} />
      {miniMeTracking.enabled && <MiniMeAfterLoad />}
      <Sonner />

      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <RoutePrefetch />
        <PortfolioTour>{({ replayTour, previewPath, previewMenu, tourOpen }) => <>
          <Navigation miniMeTracking={miniMeTracking} previewPath={previewPath} previewMenu={previewMenu} />
          <PortfolioPages previewPath={previewPath} replayTour={replayTour} cometMotion={cometMotion} />
          <SiteMeasurements tourOpen={tourOpen} />
          <PortfolioChatbot />
        </>}</PortfolioTour>
      </BrowserRouter>
  </>;
};

export default App;
