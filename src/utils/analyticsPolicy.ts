import sitemap from "../../public/sitemap.xml?raw";

const publicPaths = new Set(["/", "/projects", "/events", "/experience", "/experience/challenge-participation", "/newsletter", "/writing",
  ...[...sitemap.matchAll(/<loc>https:\/\/kaaush\.vercel\.app(\/[a-z0-9/-]*)<\/loc>/g)].map(match => match[1])]);

export function canonicalPath(path: string, base: string) {
  if (base !== "/" && !path.startsWith(base) && path !== base.slice(0, -1)) return "/not-found";
  const stripped = (base === "/" ? path : "/" + path.slice(base.length)).replace(/\/$/, "") || "/";
  return publicPaths.has(stripped) ? stripped : "/not-found";
}

export const locations = ["hero", "footer", "contact", "projects_section", "projects_archive", "project_detail", "experience_section",
  "experience_detail", "challenge_overview", "challenge_detail"] as const;
export const sections = ["home", "projects", "experience", "skills", "community", "education", "certifications", "achievements", "contact"] as const;
const categories = ["identity", "projects", "project_detail", "skills", "experience", "challenges", "education", "certifications", "achievements",
  "events", "writing", "contact", "refusal", "fallback"] as const;

type Value = string | number | boolean;
const oneOf = <T extends Value>(values: readonly T[]) => (input: Value) => values.includes(input as T);
const bounded = (max: number) => (input: Value) => typeof input === "number" && Number.isInteger(input) && input >= 0 && input <= max;
const slug = (prefix: string) => (input: Value) => typeof input === "string" && publicPaths.has(prefix + input);
const rules = {
  location: oneOf(locations), destination: oneOf(["github", "live_demo", "reference", "github_profile", "linkedin_profile", "medium_profile",
    "devto_profile", "medium", "devto", "mailto", "project", "event", "experience", "challenge", "newsletter", "writing", "section"]),
  project_slug: slug("/project/"), challenge_slug: slug("/challenges/"), challenge_count: bounded(100),
  section: oneOf(sections), percent: oneOf([25, 50, 75, 90, 100]), seconds: oneOf([10, 15, 30, 60, 120]),
  question_source: oneOf(["starter", "manual"]), question_category: oneOf(categories), starter_index: bounded(12),
  answer_source: oneOf(["local_only"]), uses_ai: oneOf([false]),
  appearance: oneOf(["light", "dark"]), action: oneOf(["play", "pause", "mute", "unmute", "apply", "remove", "reset", "active", "cleared",
    "topic_filter", "edition_open", "article_source", "subscribe", "writing_link", "related_link"]),
  filter_group: oneOf(["origin", "status", "specialty", "domain", "technology", "contribution", "sort"]),
  step: bounded(18), direction: oneOf(["forward", "back"]),
} as const;
type ParameterName = keyof typeof rules;
export type AnalyticsParams = Partial<Record<ParameterName, Value>>;

const profile = ["location", "destination"] as const;
const proof = ["location", "challenge_slug"] as const;
const assistant = ["question_category", "starter_index"] as const;
const events = {
  github_click: profile, linkedin_click: profile, medium_click: profile, devto_click: profile, email_click: profile,
  nav_logo_click: [], project_detail_click: ["location", "project_slug"], project_outbound_click: ["location", "project_slug", "destination"],
  experience_detail_click: ["location"], experience_outbound_click: ["location", "destination"], challenge_experience_click: ["location", "challenge_slug"],
  challenge_detail_view: ["challenge_slug"], challenge_overview_view: ["challenge_count"], challenge_detail_click: proof,
  challenge_github_click: proof, challenge_live_click: proof, challenge_medium_click: proof, challenge_devto_click: proof,
  challenge_certificate_click: proof, challenge_participation_click: proof, challenge_linkedin_post_click: proof,
  challenge_social_post_click: proof, challenge_project_click: ["location", "challenge_slug", "project_slug"],
  chatbot_opened: [], chatbot_closed: [], chatbot_reset: [], chatbot_citation_click: ["destination"],
  chatbot_question_submitted: ["question_source", "question_category", "uses_ai"],
  chatbot_answer_returned: ["answer_source", "question_category", "uses_ai"],
  chatbot_recruiter_summary_click: assistant, chatbot_challenge_question_click: assistant,
  chatbot_proof_links_question_click: assistant, chatbot_starter_question_clicked: assistant,
  section_view: ["section"], section_link_click: ["section"], scroll_depth: ["percent"], visible_engagement: ["seconds"],
  project_archive_search: ["action"], project_archive_filter: ["action", "filter_group"], event_archive_search: ["action"],
  event_archive_filter: ["action"], theme_changed: ["appearance"],
  minime_motion: ["action"], comet_motion: ["action"], hero_video_control: ["action"], hero_video_playback: ["action"], hero_video_progress: ["percent"],
  signal_daily_interaction: ["action"], writing_interaction: ["action", "destination"],
  tour_offered: [], tour_started: [], tour_replayed: [], tour_completed: ["step"], tour_skipped: ["step"],
  tour_dismissed: ["step"], tour_step: ["step", "direction"],
} as const satisfies Record<string, readonly ParameterName[]>;

export type AnalyticsEvent = keyof typeof events;

export function safeEvent(name: AnalyticsEvent, input?: AnalyticsParams) {
  if (!Object.prototype.hasOwnProperty.call(events, name)) return;
  const keys: readonly ParameterName[] = events[name];
  const result: AnalyticsParams = {};
  for (const key of keys) {
    const value = input?.[key];
    if (value !== undefined && rules[key](value)) result[key] = value;
  }
  return result;
}

export function routeGroup(path: string) {
  if (path === "/") return "home";
  if (path === "/experience/challenge-participation") return "challenges";
  for (const [prefix, group] of [["/project/", "project_detail"], ["/event/", "event_detail"],
    ["/experience/", "experience_detail"], ["/challenges/", "challenge_detail"], ["/newsletter/", "newsletter_edition"]]) {
    if (path.startsWith(prefix)) return group;
  }
  if (publicPaths.has(path)) return path.slice(1);
  return "not_found";
}

const referrerHosts = new Set(["www.google.com", "www.google.co.in", "www.bing.com", "search.yahoo.com",
  "duckduckgo.com", "www.linkedin.com", "linkedin.com", "github.com", "medium.com", "dev.to", "www.reddit.com"]);

export function safeReferrer(value: string) {
  try {
    const url = new URL(value);
    return referrerHosts.has(url.hostname) && url.origin === "https://" + url.hostname ? url.origin + "/" : "";
  } catch { return ""; }
}

export function validateClarityId(value: string | undefined) {
  const candidate = value?.trim();
  return candidate && /^[a-z0-9]{10}$/i.test(candidate) && !/^([a-z0-9])\1{9}$/.test(candidate) ? candidate : undefined;
}
