export const routeChunks = {
  archive: () => import("./pages/ProjectsArchive"),
  project: () => import("./pages/ProjectDetail"),
  events: () => import("./pages/EventsArchive"),
  event: () => import("./pages/EventDetail"),
  experienceOverview: () => import("./pages/ExperienceOverview"),
  experience: () => import("./pages/ExperienceDetail"),
  challengeOverview: () => import("./pages/ChallengeOverview"),
  challenge: () => import("./pages/ChallengeDetail"),
  writing: () => import("./pages/WritingPage"),
  newsletter: () => import("./components/SignalDaily").then(({ NewsletterPage }) => ({ default: NewsletterPage })),
};

type RouteName = keyof typeof routeChunks;
const imports = new Map<RouteName, ReturnType<(typeof routeChunks)[RouteName]>>();

export function loadRoute(name: RouteName) {
  const current = imports.get(name);
  if (current) return current;
  const pending = routeChunks[name]().catch(error => {
    imports.delete(name);
    throw error;
  });
  imports.set(name, pending);
  return pending;
}

let speculativeLoads = 0;

export function prefetchRoute(path: string) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (connection?.saveData || connection?.effectiveType?.includes("2g") || speculativeLoads >= 2) return;
  const name: RouteName | undefined = path === "/projects" ? "archive"
    : path === "/experience" ? "experienceOverview"
    : path === "/experience/challenge-participation" ? "challengeOverview"
    : path.startsWith("/project/") ? "project"
    : path === "/events" ? "events"
    : path.startsWith("/event/") ? "event"
    : path.startsWith("/experience/") ? "experience"
    : path.startsWith("/challenges/") ? "challenge"
    : path === "/writing" ? "writing"
    : path === "/newsletter" || path.startsWith("/newsletter/") ? "newsletter" : undefined;
  if (!name || imports.has(name)) return;
  speculativeLoads++;
  void loadRoute(name).catch(() => {}).finally(() => { speculativeLoads--; });
}
