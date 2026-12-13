import published from "./assistantPublishedExcerpts.json" with { type: "json" };
import challengeNarratives from "./challengeNarratives.json" with { type: "json" };
import { experienceNarratives } from "./experienceNarratives.js";
import { challengePath } from "./eventTypes.js";
import { portfolioKnowledge } from "./portfolioKnowledge.js";
import { eligibleExcerpt } from "./assistantEvidencePolicy.mjs";

export type EvidenceEntityType = "project" | "event" | "experience" | "challenge" | "collection";
export type PortfolioEvidence = {
  id: string;
  entityId: string;
  entityType: EvidenceEntityType;
  sourceReference: string;
  publicRoute: string;
  approvedExcerpt: string;
  knowledgeCategory?: string;
  attribution: string;
  date?: string;
  datePrecision: "day" | "month" | "year" | "month-day" | "period" | "unspecified";
  verification: "approved" | "unreviewed";
  outcomeType: "as-published" | "participation" | "not-applicable";
  classification: "public" | "internal" | "private" | "secret";
  relatedEvidence?: readonly string[];
};

export type AssistantEntity = {
  id: string;
  kind: Exclude<EvidenceEntityType, "collection">;
  slug: string;
  title: string;
  route: string;
  aliases: readonly string[];
  related: readonly string[];
  evidence: readonly PortfolioEvidence[];
};

type Excerpt = readonly [id: string, title: string, text: string];
const index: Record<"project" | "event", Readonly<Record<string, string[][]>>> = published;
const selectedExcerpts = (kind: "project" | "event", slug: string): Excerpt[] =>
  (index[kind][slug] ?? []).map(([id, title, text]) => [id, title, text]);
const narratives: Readonly<Record<string, { status: string; problem: string; approach: string; outcome: string }>> = challengeNarratives;

export function isPublicEvidence(record: PortfolioEvidence) {
  return record.classification === "public" && record.verification === "approved";
}

function datePrecision(date?: string): PortfolioEvidence["datePrecision"] {
  if (!date) return "unspecified";
  if (/^\w+ \d{1,2} \(year not listed\)$/.test(date)) return "month-day";
  if (/^\d{4}-\d{2}-\d{2}$|^\d{1,2} \w+ \d{4}/.test(date)) return "day";
  if (/^\d{4}-\d{2}$|^\w+ \d{4}/.test(date)) return "month";
  return /^\d{4}$/.test(date) ? "year" : "period";
}

type EntityInput = Omit<AssistantEntity, "id" | "evidence"> & {
  source: string;
  summarySource?: string;
  legacyStatusSource?: string;
  excerpts: readonly Excerpt[];
  attribution: string;
  date?: string;
};

function entity(input: EntityInput): AssistantEntity {
  const { kind, slug, title, route, aliases, related, source, summarySource, legacyStatusSource, excerpts, attribution, date } = input;
  const id = kind + ":" + slug;
  return {
    id, kind, slug, title, route, aliases, related,
    evidence: excerpts.filter(([, label, text]) => eligibleExcerpt(label) && eligibleExcerpt(text))
      .map(([chapter, label, approvedExcerpt]) => ({
      id: id + ":" + chapter,
      entityId: id,
      entityType: kind,
      sourceReference: chapter === "summary" && summarySource ? summarySource
        : chapter === "legacy-published-status" && legacyStatusSource ? legacyStatusSource : source + "#" + chapter,
      publicRoute: route + (chapter === "summary" || chapter === "legacy-published-status" ? "" : "#" + chapter),
      approvedExcerpt,
      knowledgeCategory: label,
      attribution,
      date,
      datePrecision: datePrecision(date),
      outcomeType: kind !== "challenge" && kind !== "event" ? "as-published"
        : /^(Organizer program|Project association|Legacy portfolio)/.test(attribution) ? "not-applicable" : "participation",
      classification: "public",
      verification: "approved",
      relatedEvidence: related.map(relatedId => relatedId + ":summary"),
    })),
  };
}

// Aliases here preserve established naming while keeping project and event identities separate.
const projectNames: Readonly<Record<string, readonly string[]>> = {
  "agroguia-ai": ["Agroguia", "Agroguía"],
  "youtube-review": ["YouTube Review", "YouTube AI Review"],
  "gym-membership": ["FitZone"],
  "ai-crowd-intelligence": ["AI Crowd Intelligence", "Crowd Intelligence"],
  "sistemaa-electoral": ["Sistemaa"],
  "krishi-seva": ["Krishi Seva"],
  "google-product-analysis": ["Tableau project", "Google Products analysis"],
  "vaaniplan": ["Vaani Plan"],
  "schemeseva": ["Scheme Seva"],
  "reversepath": ["Retraza"],
};

const eventNames: Readonly<Record<string, readonly string[]>> = {
  "codex-hackathon-bengaluru-2026": ["Codex Bengaluru hackathon", "Bengaluru Codex hackathon"],
  "n8n-meetup-nisum-hyderabad-2026": ["n8n Meetup Hyderabad"],
};

const experienceNames: Readonly<Record<string, readonly string[]>> = {
  "aashay-social-media": ["Aashay"],
  "wipro-talentnext-dotnet": ["Wipro TalentNext", "TalentNext"],
  "edunet-ai-engineer": ["Edunet"],
  "forage-deloitte-data-analytics": ["Deloitte Data Analytics", "Deloitte simulation"],
  "forage-tata-data-visualisation": ["Tata Data Visualisation", "Tata simulation"],
};

const projects = portfolioKnowledge.projects.map(project => entity({
  kind: "project", slug: project.slug, title: project.title,
  route: "/project/" + project.slug,
  source: "src/data/case-studies/" + project.slug + ".json",
  summarySource: "src/data/projectCatalog.ts:" + project.slug,
  attribution: "Kaushik Yellanki, published project case study",
  date: project.date?.label,
  aliases: [
    ...(project.aliases ?? []), ...(projectNames[project.slug] ?? []),
    ...(project.references ?? []).filter(ref => ref.kind === "source" && /^https:\/\/github\.com\//.test(ref.url))
      .flatMap(ref => {
        const repository = new URL(ref.url).pathname.split("/")[2];
        return repository ? [ref.url, ...(repository.toLowerCase() === "kaushik" ? [] : [repository])] : [];
      }),
  ],
  related: [
    ...(project.related ?? []).map(slug => "project:" + slug),
    ...portfolioKnowledge.events.filter(event => event.project === project.slug).map(event => event.id),
  ],
  excerpts: [["summary", "Project overview", project.description], ...selectedExcerpts("project", project.slug)],
}));

const events = portfolioKnowledge.events.map(event => entity({
  kind: "event", slug: event.slug, title: event.title, route: "/event/" + event.slug,
  source: "src/data/event-narratives/" + event.slug + ".json",
  summarySource: "src/data/eventCatalog.ts:" + event.slug,
  attribution: event.evidence, date: event.date,
  aliases: [event.title.split(/,| [-–—] /)[0], ...(eventNames[event.slug] ?? [])],
  related: [
    ...(event.relatedEvents ?? []).map(slug => "event:" + slug),
    ...(event.project ? ["project:" + event.project] : []),
    ...(challengePath(event) ? ["challenge:" + (event.challenge ?? event.slug)] : []),
  ],
  excerpts: [["summary", "Event overview", event.description], ...selectedExcerpts("event", event.slug)],
}));

const experiences = portfolioKnowledge.experiences.map(entry => entity({
  kind: "experience", slug: entry.slug, title: entry.company + " · " + entry.title,
  route: "/experience/" + entry.slug, source: "src/data/experienceNarratives.ts",
  attribution: "Kaushik Yellanki, published experience record", date: entry.period,
  aliases: [entry.company.split(" (")[0], ...(experienceNames[entry.slug] ?? [])],
  summarySource: "src/data/experiences.ts:" + entry.slug,
  related: (experienceNarratives[entry.slug].related ?? [])
    .filter(({ to }) => /^\/project\/[a-z0-9-]+$/.test(to)).map(({ to }) => "project:" + to.slice(9)),
  excerpts: [
    ["summary", "Experience overview", entry.description],
    ...experienceNarratives[entry.slug].chapters.map(({ id, title, paragraphs }): Excerpt =>
      [id, title, paragraphs[0]]),
  ],
}));

// Explicit catalog links are the only automatic reconciliation. Unlinked older
// entries remain separate, with limited summaries and no inferred outcomes.
const challengeEvents = portfolioKnowledge.events.filter(event => Boolean(challengePath(event)));
const linked = new Set(challengeEvents.map(event => event.challenge).filter(Boolean));
const challenges = [
  ...challengeEvents.map(event => {
    const slug = event.challenge ?? event.slug;
    const legacy = portfolioKnowledge.challenges.find(entry => entry.slug === event.challenge);
    const story = narratives[event.slug];
    const excerpts: Excerpt[] = [["summary", "Challenge overview", event.description]];
    if (story) excerpts.push(
      ["problem-and-motivation", "Problem and motivation", story.problem],
      ["approach-and-implementation", "Approach and implementation", story.approach],
      ["outcome-and-applications", "Outcome and practical applications", story.outcome],
    );
    if (legacy?.dataStatus === "verified") {
      excerpts.push(["legacy-published-status", "Earlier published record", legacy.status]);
    }
    return entity({
      kind: "challenge", slug, title: legacy?.title ?? event.title,
      route: challengePath(event), source: "src/data/challengeNarratives.json:" + event.slug,
      attribution: event.evidence, date: event.date, aliases: [event.title, event.slug, ...(eventNames[event.slug] ?? [])],
      summarySource: "src/data/eventCatalog.ts:" + event.slug,
      legacyStatusSource: legacy ? "src/data/challenges.ts:" + legacy.slug + "#status" : undefined,
      related: [event.id, ...(event.project ? ["project:" + event.project] : [])], excerpts,
    });
  }),
  ...portfolioKnowledge.challenges.filter(entry => !linked.has(entry.slug)).map(entry => entity({
    kind: "challenge", slug: entry.slug, title: entry.title, route: "/challenges/" + entry.slug,
    source: "src/data/challenges.ts:" + entry.slug, attribution: "Legacy portfolio entry with limited published evidence",
    date: entry.date ?? undefined, aliases: [], related: [],
    excerpts: [["summary", "Limited challenge record", entry.summary]],
  })),
];

export const assistantEntities = [...projects, ...events, ...experiences, ...challenges];
const entitiesById = new Map(assistantEntities.map(entry => [entry.id, entry]));
const recordsById = new Map(assistantEntities.flatMap(entry => entry.evidence.map(record => [record.id, record] as const)));

if (entitiesById.size !== assistantEntities.length || recordsById.size !== assistantEntities.reduce((n, entry) => n + entry.evidence.length, 0)) {
  throw new Error("Duplicate assistant identity.");
}
for (const entry of assistantEntities) {
  if (!recordsById.has(entry.id + ":summary") || entry.related.some(id => !entitiesById.has(id))) {
    throw new Error("Incomplete assistant entity or relationship.");
  }
  for (const record of entry.evidence) Object.freeze(record);
}

export function findAssistantEntity(id: string) {
  return entitiesById.get(id);
}

export function findApprovedEvidence(id: string) {
  const record = recordsById.get(id);
  return record && isPublicEvidence(record) ? record : undefined;
}
