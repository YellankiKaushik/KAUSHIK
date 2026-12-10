import { eventCatalog } from "./eventCatalog";
import { challengePath } from "./eventTypes";
import { projectCatalog } from "./projectCatalog";

export const competitionJourney = eventCatalog
  .filter(event => event.kind === "Competition and builds")
  .map(event => ({
    event,
    path: challengePath(event)!,
    project: projectCatalog.find(project => project.slug === event.project),
  }))
  .sort((a, b) => (b.event.date ?? "").localeCompare(a.event.date ?? "") || a.event.title.localeCompare(b.event.title));
