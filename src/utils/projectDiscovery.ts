import { projectTaxonomy, type ProjectSummary } from "../data/projectTaxonomy.js";

export const discoveryGroups = {
  specialty: "Specialization", origin: "Origin", contribution: "Contribution", domain: "Domain",
  technology: "Technology", status: "Lifecycle",
} as const;
export type FilterGroup = keyof typeof discoveryGroups;
export const filterGroups = Object.keys(discoveryGroups) as FilterGroup[];

export const projectSorts = {
  featured: "Featured first", newest: "Newest first", oldest: "Oldest first", az: "Name A–Z", za: "Name Z–A",
} as const;
export type ProjectSort = keyof typeof projectSorts;

const technologyAliases = [
  [/\breact\s*\.?\s*js\b/g, "react"], [/\bnode\s*\.?\s*js\b/g, "nodejs"], [/\bnode\b/g, "nodejs"],
  [/\bnext\s*\.?\s*js\b/g, "nextjs"], [/\bpython\s*3(?:\.\d+)?\b/g, "python"], [/(^|\s)c#(?=\s|$)/g, "$1c sharp"],
] as const;

export function normalizeProjectSearch(value: string) {
  const plain = value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  return technologyAliases.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), plain)
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const technologyKey = (name: string) => normalizeProjectSearch(name).replace(/ /g, "-");
type Options = Record<FilterGroup, { key: string; label: string; count: number }[]>;

export function projectFilterValues(project: ProjectSummary, group: FilterGroup): readonly string[] {
  return group === "technology" ? project.technologies.map(technologyKey) : project.classification[group];
}

export function buildDiscovery(projects: readonly ProjectSummary[]) {
  const options = Object.fromEntries(filterGroups.map(group => {
    const labels = group === "technology"
      ? new Map(projects.flatMap(project => project.technologies.map(name => [technologyKey(name), name] as const)))
      : new Map(Object.entries(projectTaxonomy[group]));
    const values = [...labels].flatMap(([key, label]) => {
      const count = projects.filter(project => projectFilterValues(project, group).includes(key)).length;
      return count ? [{ key, label, count }] : [];
    });
    return [group, values.sort((a, b) => a.label.localeCompare(b.label, "en"))];
  })) as Options;

  const indexed = projects.map((project, order) => ({
    project, order,
    text: normalizeProjectSearch([
      project.title, project.description, ...(project.aliases ?? []), ...project.technologies,
      ...Object.entries(project.classification).flatMap(([group, values]) => values.map((value: string) =>
        (projectTaxonomy[group as keyof typeof projectTaxonomy] as Record<string, string>)[value])),
      ...(project.events ?? []).flatMap(event => [event.name, event.context]),
    ].join(" ")),
  }));

  return {
    options,
    search(params: URLSearchParams) {
      const requestedSort = params.get("sort");
      const sort: ProjectSort = requestedSort && Object.prototype.hasOwnProperty.call(projectSorts, requestedSort) ? requestedSort as ProjectSort : "featured";
      const query = (params.get("q") ?? "").slice(0, 160);
      const tokens = normalizeProjectSearch(query).split(" ").filter(Boolean);
      const active = filterGroups.flatMap(group => options[group]
        .filter(option => params.getAll(group).includes(option.key)).map(option => ({ ...option, group })));
      const selected = filterGroups.map(group => ({ group, keys: active.filter(option => option.group === group).map(option => option.key) }))
        .filter(({ keys }) => keys.length);

      const matching = indexed.filter(({ project, text }) => tokens.every(token => text.includes(token)) && selected.every(({ group, keys }) =>
        projectFilterValues(project, group).some(value => keys.includes(value))));

      matching.sort(({ project: a, order: ia }, { project: b, order: ib }) => {
        if (sort === "featured") return (a.featured ?? Infinity) - (b.featured ?? Infinity) || ia - ib;
        if (sort === "az" || sort === "za") return (sort === "az" ? 1 : -1) * a.title.localeCompare(b.title, "en") || ia - ib;
        if (!a.date || !b.date) return Number(!a.date) - Number(!b.date) || ia - ib;
        return (sort === "oldest" ? 1 : -1) * a.date.order.localeCompare(b.date.order) || ia - ib;
      });
      return { query, active, sort, projects: matching.map(({ project }) => project) };
    },
  };
}
