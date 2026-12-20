import { assistantStarters } from "@/data/assistantStarters";

type TourTarget = { selector: string; fixed?: boolean; scope?: "page" };

export type TourStep = {
  id: string;
  title: string;
  description: string;
  // Routes shown in the tour use usePageSeo so the preview does not publish metadata.
  path?: string;
  targets?: readonly TourTarget[];
  compactDescription?: string;
  examples?: readonly string[];
};

const control = (name: string): TourTarget => ({ selector: `[data-tour-target="${name}"]`, fixed: true });
const page = (selector: string): TourTarget => ({ selector, scope: "page" });

export const tourSteps: readonly TourStep[] = [
  {
    id: "welcome", title: "Welcome to the KAUSHIK portfolio",
    description: "Take a quick look around Kaushik Yellanki’s portfolio. You can leave at any time and replay the tour from the footer.",
  },
  {
    id: "navigation", title: "Find your way around",
    description: "Use the top navigation to jump to projects, experience, events, education and other sections of the portfolio.",
    compactDescription: "Open Menu to jump to projects, experience, events, education and other sections of the portfolio.",
    targets: [control("desktop-navigation"), { selector: ".nav-menu[open] .menu-list", fixed: true }, control("menu-trigger")],
  },
  {
    id: "theme", title: "Light and Dark mode",
    description: "Use this switch to choose Light or Dark mode. Your selection is remembered when you return.",
    targets: [control("theme")],
  },
  {
    id: "minime", title: "Pause or play MiniMe",
    description: "This button pauses or resumes the MiniMe character that follows your cursor. Tracking requires a mouse and is unavailable when reduced motion is enabled.",
    targets: [control("minime")],
  },
  {
    id: "signal", title: "Read Signal Daily",
    description: "Open Signal Daily for AI and technology briefings. Browse published editions and subscribe by email when subscriptions are available.",
    targets: [control("signal")],
  },
  {
    id: "explore-work", title: "Explore my work",
    description: "Start here to jump to Selected Work, where featured projects introduce the problems, technologies and results behind each build.",
    path: "/", targets: [page('[data-tour-target="explore-work"]')],
  },
  {
    id: "more-work", title: "Browse all projects",
    description: "Use Explore More of My Work below the featured projects to open the full project archive.",
    path: "/", targets: [page('[data-tour-target="more-work"]')],
  },
  {
    id: "project-discovery", title: "Search and filter the archive",
    description: "Search by project, technology or event. Use Filters to narrow the results, then open a project card to read its case study.",
    path: "/projects", targets: [page(".project-discovery"), page(".project-search")],
  },
  {
    id: "case-study", title: "Read an engineering case study",
    description: "See how a project was built. The contents on case studies like Kaushik’s portfolio link to chapters on implementation, decisions and supporting evidence.",
    path: "/project/kaushik-portfolio", targets: [page(".project-study-nav"), page(".project-study-heading h1")],
  },
  {
    id: "experience", title: "Professional experience",
    description: "Read about Kaushik’s roles, responsibilities and contributions. Open a role to see how it connects to projects and supporting evidence.",
    path: "/", targets: [page("#experience .section-title")],
  },
  {
    id: "skills", title: "Skills and expertise",
    description: "Browse grouped skills across AI, software engineering and data. Follow the supporting links to see those skills applied in real projects.",
    path: "/", targets: [page("#skills-title")],
  },
  {
    id: "education", title: "Education and credentials",
    description: "Find academic records here. The Certificates section below covers credentials and professional learning.",
    path: "/", targets: [page("#education .section-title")],
  },
  {
    id: "achievements", title: "Achievements",
    description: "Explore selected milestones and recognitions. Open the linked records for context on individual achievements.",
    path: "/", targets: [page("#achievements .section-title")],
  },
  {
    id: "events", title: "Technology Events and Community Meetups",
    description: "Browse featured meetups, demos and developer events. Explore All Events opens the full archive with details and takeaways.",
    path: "/", targets: [page("#community .section-title")],
  },
  {
    id: "writing", title: "Technical Writing",
    description: "Find articles, technical guides and event reflections. You can return to Technical Writing from the Community links in the footer.",
    path: "/writing", targets: [page(".writing-heading h1")],
  },
  {
    id: "profiles", title: "GitHub and LinkedIn",
    description: "Visit GitHub for repositories and LinkedIn for Kaushik’s professional profile. Both links are also available in the footer.",
    path: "/", targets: [page('[data-tour-target="profiles"]')],
  },
  {
    id: "assistant", title: "Ask the Portfolio Assistant",
    description: "Open the assistant to ask about Kaushik’s work. It answers using published portfolio information and can point you to related pages.",
    examples: [assistantStarters[1], assistantStarters[2]],
    targets: [control("assistant")],
  },
  {
    id: "completion", title: "You’re ready to explore",
    description: "Pick a project, read a case study or ask the Portfolio Assistant a question. Replay the tour anytime from the footer.",
  },
];
