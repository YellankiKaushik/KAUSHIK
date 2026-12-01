import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useMatch } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";
import ProjectsArchive from "./pages/ProjectsArchive";
import ExperienceDetail from "./pages/ExperienceDetail";
import ChallengeOverview from "./pages/ChallengeOverview";
import ChallengeDetail from "./pages/ChallengeDetail";
import Navigation from "@/components/Navigation";
import GetInTouchSection from "@/components/GetInTouchSection";
import PortfolioChatbot from "@/components/PortfolioChatbot";
import ScrollToTop from "./components/ScrollToTop";
import { NewsletterPage } from "./components/SignalDaily";


const queryClient = new QueryClient();

export function PortfolioPages() {
  const home = useMatch("/");
  const newsletter = useMatch("/newsletter/*");
  const archive = useMatch("/projects");

  return <>
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/newsletter" element={<NewsletterPage />} />
        <Route path="/newsletter/:slug" element={<NewsletterPage />} />
        <Route path="/projects" element={<ProjectsArchive />} />
        <Route path="/project/:slug" element={<ProjectDetail />} />
        <Route path="/experience/challenge-participation" element={<ChallengeOverview />} />
        <Route path="/experience/:slug" element={<ExperienceDetail />} />
        <Route path="/challenges/:slug" element={<ChallengeDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    {!newsletter && !archive && <GetInTouchSection expanded={Boolean(home)} />}
  </>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Navigation />
        <PortfolioPages />
        <PortfolioChatbot />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
