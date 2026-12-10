export const eventTypes = ["Buildathon","Conference","Developer program","Hackathon","Meetup","Networking","Startup event","Technical competition","Technical talk","Workshop"] as const;
export const eventTopics = ["AI agents","AI and ML","Cloud infrastructure","Data engineering","Databases","Developer tooling","Entrepreneurship","Open source","Product engineering","Security and governance","Software engineering","System architecture","Workflow automation"] as const;
export const eventRoles = ["Attendee","Builder","Built from event brief","Participation unconfirmed","Presenter"] as const;

export type EventPhoto = {
  file: string;
  alt: string;
  caption: string;
  credit: string;
  width: number;
  height: number;
};

export type EventSummary = {
  id: `event:${string}`;
  slug: string;
  title: string;
  description: string;
  date?: string;
  dateLabel?: string;
  organizer: string;
  city?: string;
  venue?: string;
  kind: "Community" | "Competition and builds";
  format: "In person" | "Online" | "Hybrid" | "Unspecified";
  type: readonly (typeof eventTypes)[number][];
  topic: readonly (typeof eventTopics)[number][];
  role: readonly (typeof eventRoles)[number][];
  evidence: "Public first-person account" | "Owner-reported participation" | "Organizer program" | "Project association";
  technology: readonly string[];
  source?: string;
  references?: readonly { label: string; url: string }[];
  relatedEvents?: readonly string[];
  photos?: readonly EventPhoto[];
  project?: string;
  challenge?: string;
  publication?: string;
  featured?: number;
};

export type EventChapter = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};
export const eventSectionTitle = "Technology Events and Community Meetups";

export function challengePath(event: EventSummary) {
  return event.kind === "Competition and builds" ? "/challenges/" + (event.challenge ?? event.slug) : undefined;
}
