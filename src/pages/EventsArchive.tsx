import { useEffect, useRef } from "react";
import { ArrowLeft, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import EventCard from "@/components/EventCard";
import { useSearchMeasurement } from "@/hooks/useSearchMeasurement";
import { trackEvent } from "@/utils/analytics";
import { eventCatalog } from "@/data/eventCatalog";
import { eventSectionTitle } from "@/data/eventTypes";
import { discoverEvents, eventGroups, eventGroupKeys, eventOptions, eventSorts, type EventGroup } from "@/utils/eventDiscovery";
import { setPageSeo } from "@/utils/seo";
import "./projects.css";
import "./community.css";

const description = "Explore developer meetups, workshops and technical competitions. Each entry identifies the type of participation or the program it documents.";

export default function EventsArchive() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const input = useRef<HTMLInputElement>(null);
  const measureSearch = useSearchMeasurement("event_archive_search");
  const { query, active, sort, events } = discoverEvents(params);

  useEffect(() => {
    setPageSeo(eventSectionTitle + " | Kaushik Yellanki", description, "/events");
  }, []);

  const update = (key: string, values: readonly string[], replace = false) => {
    const next = new URLSearchParams(params);
    next.delete(key);
    for (const value of values) if (value) next.append(key, value);
    setParams(next, { replace });
  };
  const toggle = (group: EventGroup, key: string) => {
    const keys = active.filter(option => option.group === group).map(option => option.key);
    trackEvent("event_archive_filter", { action: keys.includes(key) ? "remove" : "apply" });
    update(group, keys.includes(key) ? keys.filter(value => value !== key) : [...keys, key]);
  };
  const reset = () => {
    if (query) measureSearch(false);
    trackEvent("event_archive_filter", { action: "reset" });
    setParams({});
    input.current?.focus({ preventScroll: true });
  };

  return <div className="wrap event-archive">
    <Link className="text-link" to="/#community"><ArrowLeft size={17} aria-hidden="true" />Back to events on the homepage</Link>
    <header className="archive-heading">
      <h1 className="professional-heading page-title" tabIndex={-1} data-route-heading>{eventSectionTitle}</h1>
      <p className="copy">{description}</p>
    </header>
    <section className="project-discovery" aria-label="Event discovery">
      <form role="search" className="project-search" data-clarity-mask="true" onSubmit={event => event.preventDefault()}>
        <label htmlFor="event-query">Search events</label>
        <div className="project-search-field"><Search size={18} aria-hidden="true" />
          <input id="event-query" ref={input} type="search" value={query} maxLength={160}
            onChange={event => {
              const value = event.target.value;
              measureSearch(Boolean(value.trim()));
              update("q", [value], true);
            }} placeholder="Event, organizer, or technology" />
        </div>
      </form>
      <label className="project-sort" htmlFor="event-sort">Sort by
        <select id="event-sort" value={sort} onChange={event => update("sort", event.target.value === "newest" ? [] : [event.target.value])}>
          {Object.entries(eventSorts).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <details className="project-filters">
        <summary><SlidersHorizontal size={18} aria-hidden="true" />Filters {active.length > 0 && <span>({active.length})</span>}<ChevronDown className="filter-chevron" size={18} aria-hidden="true" /></summary>
        <p className="copy">Choose any options within a group. Results must match every selected group.</p>
        <div className="project-filter-groups">
          {eventGroupKeys.map(group => <details key={group} className="project-filter-group">
            <summary>{eventGroups[group]}<ChevronDown className="filter-chevron" size={16} aria-hidden="true" /></summary>
            <fieldset className="project-filter-options">
              <legend className="sr-only">{eventGroups[group]}</legend>
              {eventOptions(group).map(option => <label key={option.key}>
                <input type="checkbox" checked={active.some(item => item.group === group && item.key === option.key)}
                  onChange={() => toggle(group, option.key)} />
                <span>{option.label} <span className="filter-count">({option.count})</span></span>
              </label>)}
            </fieldset>
          </details>)}
        </div>
      </details>
    </section>
    <div className="project-results-bar">
      <p role="status" aria-atomic="true">{events.length} of {eventCatalog.length} events</p>
      {(query || active.length > 0 || sort !== "newest") && <button type="button" className="text-link" onClick={reset}>Clear all</button>}
    </div>
    {active.length > 0 && <ul className="project-active-filters" aria-label="Active event filters">
      {active.map(({ group, key, label }) => <li key={group + key}>
        <button type="button" aria-label={`Remove ${eventGroups[group]} filter ${label}`} onClick={() => {
          toggle(group, key);
          input.current?.focus({ preventScroll: true });
        }}>{label}<X size={15} aria-hidden="true" /></button>
      </li>)}
    </ul>}
    {events.length ? <section aria-label="Event results">
      <h2 className="sr-only">Event results</h2>
      <div className="event-grid">{events.map(event => <EventCard event={event} key={event.id} archiveSearch={search} />)}</div>
    </section> : <section className="project-empty">
      <h2 className="professional-subheading">No matching events</h2>
      <p className="copy">Try a different search or clear your filters.</p>
      <button className="action golden-surface" type="button" onClick={reset}>Reset search and filters</button>
    </section>}
  </div>;
}
