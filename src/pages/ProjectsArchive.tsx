import { useRef } from "react";
import { ArrowLeft, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import ProjectCard from "@/components/ProjectCard";
import { useSearchMeasurement } from "@/hooks/useSearchMeasurement";
import { trackEvent } from "@/utils/analytics";
import { projectCatalog } from "@/data/projectCatalog";
import { buildDiscovery, discoveryGroups, filterGroups, projectSorts, type FilterGroup } from "@/utils/projectDiscovery";
import { usePageSeo } from "@/utils/seo";
import "./projects.css";

const summary = "Explore engineering case studies across AI, full-stack applications, developer tools, and competition builds.";
const discovery = buildDiscovery(projectCatalog);

export default function ProjectsArchive() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const searchInput = useRef<HTMLInputElement>(null);
  const measureSearch = useSearchMeasurement("project_archive_search");
  const { query, active, sort, projects } = discovery.search(params);
  const canReset = Boolean(query || active.length || sort !== "featured");

  const update = (key: string, values: string[], replace = false) => {
    const next = new URLSearchParams(params);
    next.delete(key);
    for (const value of values) if (value) next.append(key, value);
    setParams(next, { replace });
  };
  const toggle = (group: FilterGroup, key: string) => {
    const keys = active.filter(option => option.group === group).map(option => option.key);
    trackEvent("project_archive_filter", { action: keys.includes(key) ? "remove" : "apply", filter_group: group });
    update(group, keys.includes(key) ? keys.filter(value => value !== key) : [...keys, key]);
  };
  const reset = () => {
    if (query) measureSearch(false);
    trackEvent("project_archive_filter", { action: "reset" });
    setParams({});
    searchInput.current?.focus({ preventScroll: true });
  };

  usePageSeo("All Projects | Kaushik Yellanki", summary, "/projects");

  return (
    <div className="wrap project-archive">
      <Link className="text-link" to="/#projects"><ArrowLeft size={17} aria-hidden="true" />Back to Portfolio</Link>
      <header className="archive-heading">
        <h1 className="professional-heading page-title" tabIndex={-1} data-route-heading>All Projects</h1>
        <p className="copy">{summary}</p>
      </header>
      <section className="project-discovery" aria-label="Project discovery">
        <form role="search" className="project-search" data-clarity-mask="true" onSubmit={event => event.preventDefault()}>
          <label htmlFor="project-query">Search projects</label>
          <div className="project-search-field"><Search size={18} aria-hidden="true" />
            <input ref={searchInput} id="project-query" type="search" value={query} maxLength={160}
              onChange={event => {
                const value = event.target.value;
                measureSearch(Boolean(value.trim()));
                update("q", [value], true);
              }} placeholder="Project, technology, or event" />
          </div>
        </form>
        <label className="project-sort" htmlFor="project-sort">Sort by
          <select id="project-sort" value={sort} onChange={event => {
            trackEvent("project_archive_filter", { action: "apply", filter_group: "sort" });
            update("sort", event.target.value === "featured" ? [] : [event.target.value]);
          }}>
            {Object.entries(projectSorts).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
        <details className="project-filters">
          <summary><SlidersHorizontal size={18} aria-hidden="true" /> Filters {active.length > 0 && <span>({active.length})</span>}<ChevronDown className="filter-chevron" size={18} aria-hidden="true" /></summary>
          <p className="copy">Choose any options within a group. Results must match every selected group.</p>
          <div className="project-filter-groups">
            {filterGroups.map(group => <details className="project-filter-group" key={group}>
              <summary>{discoveryGroups[group]}<ChevronDown className="filter-chevron" size={16} aria-hidden="true" /></summary>
              <fieldset className="project-filter-options">
                <legend className="sr-only">{discoveryGroups[group]}</legend>
                {discovery.options[group].map(option => <label key={option.key}>
                  <input type="checkbox" checked={active.some(item => item.group === group && item.key === option.key)} onChange={() => toggle(group, option.key)} />
                  <span>{option.label} <span className="filter-count">({option.count})</span></span>
                </label>)}
              </fieldset>
            </details>)}
          </div>
        </details>
      </section>
      <div className="project-results-bar" id="project-results">
        <p role="status" aria-atomic="true">{projects.length} of {projectCatalog.length} projects</p>
        {canReset && <button className="text-link" type="button" onClick={reset}>Clear all</button>}
      </div>
      {active.length > 0 && <ul className="project-active-filters" aria-label="Active project filters">
        {active.map(({ group, key, label }) => <li key={`${group}-${key}`}>
          <button type="button" aria-label={`Remove ${discoveryGroups[group]} filter ${label}`} onClick={() => {
            toggle(group, key);
            searchInput.current?.focus({ preventScroll: true });
          }}>{label}<X size={15} aria-hidden="true" /></button>
        </li>)}
      </ul>}
      {projects.length === 0 ? <section className="project-empty">
        <h2 className="professional-subheading">No matching projects</h2>
        <p className="copy">Try a different search or clear your filters.</p>
        <button className="action golden-surface" type="button" onClick={reset}>Reset search and filters</button>
      </section> : <div className="project-grid archive-grid">
        {projects.map(project => <ProjectCard key={project.slug} project={project} archiveSearch={search} />)}
      </div>}
    </div>
  );
}
