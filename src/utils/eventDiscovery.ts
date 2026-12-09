import { eventCatalog } from "../data/eventCatalog.js";
import type { EventSummary } from "../data/eventTypes.js";

export const eventGroups = {
  type: "Event type", topic: "Technical focus", role: "Participation",
  format: "Format", city: "Location", technology: "Technology", organizer: "Organizer",
} as const;
export type EventGroup = keyof typeof eventGroups;
export const eventGroupKeys = Object.keys(eventGroups) as EventGroup[];

export const eventSorts = {
  newest: "Newest first", oldest: "Oldest first", az: "Name A–Z",
  za: "Name Z–A", curated: "Curated order",
} as const;
type Sort = keyof typeof eventSorts;

const normalize = (value: string) => value.toLowerCase().normalize("NFD")
  .replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const filterKey = (value: string) => normalize(value).replace(/ /g, "-");
const values = (event: EventSummary, group: EventGroup): readonly string[] => {
  const value = event[group];
  return typeof value === "string" ? [value] : value ?? [];
};
type Option = { key: string; label: string; count: number };
const options = new Map(eventGroupKeys.map(group => {
  const byKey = new Map<string, Option>();
  for (const event of eventCatalog) {
    for (const label of new Set(values(event, group))) {
      const key = filterKey(label);
      const existing = byKey.get(key);
      if (existing) existing.count++;
      else byKey.set(key, { label, key, count: 1 });
    }
  }
  return [group, [...byKey.values()].sort((a, b) => a.label.localeCompare(b.label, "en"))] as const;
}));

const index = eventCatalog.map(event => ({
  event,
  text: normalize([event.title, event.description, event.organizer, event.city, event.venue,
    event.kind, ...eventGroupKeys.flatMap(group => values(event, group))].join(" ")),
}));

export function eventOptions(group: EventGroup) {
  return options.get(group) ?? [];
}

export function discoverEvents(params: URLSearchParams) {
  const query = (params.get("q") ?? "").slice(0, 160);
  const tokens = normalize(query).split(" ").filter(Boolean);
  const requested = params.get("sort") ?? "";
  const sort: Sort = Object.prototype.hasOwnProperty.call(eventSorts, requested) ? requested as Sort : "newest";
  const active = eventGroupKeys.flatMap(group => {
    const selected = new Set(params.getAll(group));
    return eventOptions(group).filter(option => selected.has(option.key)).map(option => ({ ...option, group }));
  });
  const selections = eventGroupKeys.map(group => ({
    group, keys: active.filter(option => option.group === group).map(option => option.key),
  })).filter(({ keys }) => keys.length);
  const events = index.filter(({ event, text }) => tokens.every(token => text.includes(token)) &&
    selections.every(({ group, keys }) => values(event, group).some(label => keys.includes(filterKey(label)))))
    .map(({ event }) => event);
  const alphabetical = (a: EventSummary, b: EventSummary) => a.title.localeCompare(b.title, "en");
  const chronological = (a: EventSummary, b: EventSummary, direction: number) => {
    if (!a.date || !b.date) return Number(!a.date) - Number(!b.date) || alphabetical(a, b);
    return direction * a.date.localeCompare(b.date) || alphabetical(a, b);
  };
  events.sort((a, b) => {
    if (sort === "az" || sort === "za") return (sort === "az" ? 1 : -1) * alphabetical(a, b);
    if (sort === "curated") return (a.featured ?? Infinity) - (b.featured ?? Infinity) || chronological(a, b, -1);
    return chronological(a, b, sort === "oldest" ? 1 : -1);
  });
  return { query, sort, active, events };
}
