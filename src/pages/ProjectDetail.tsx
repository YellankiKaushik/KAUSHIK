import { lazy } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { eventCatalog } from "@/data/eventCatalog";
import { projectCatalog } from "@/data/projectCatalog";
import { publications } from "@/data/publications";
import { caseStudyLoaders, type CaseStudySection } from "@/data/projectCaseStudies";
import { projectTaxonomy } from "@/data/projectTaxonomy";
import { DetailLayout } from "@/components/DetailContent";
import EngineeringWorkflow from "@/components/EngineeringWorkflow";
import ProjectScreenshotFigure from "@/components/ProjectScreenshotFigure";
import { trackEvent } from "@/utils/analytics";
import { usePageSeo } from "@/utils/seo";
import NotFound from "./NotFound";
import "./projects.css";

const bySlug = new Map(projectCatalog.map(project => [project.slug, project]));

type StudyLinks = { events?: boolean; relatedEvents: boolean; relatedWriting: boolean; related: boolean; archiveState: unknown };

function StudyContent({ sections, events, relatedEvents, relatedWriting, related, archiveState }: StudyLinks & { sections: readonly CaseStudySection[] }) {
  const links = [
    ...sections.map(({ id, title }) => ({ id, title })),
    ...(events ? [{ id: "event-context", title: "Event context" }] : []),
    ...(relatedEvents ? [{ id: "related-events", title: "Related events" }] : []),
    ...(relatedWriting ? [{ id: "related-writing", title: "Related writing" }] : []),
    ...(related ? [{ id: "related-work", title: "Related work" }] : []),
  ];
  return <>
    <nav className="project-study-nav" aria-label="On this page">
      <h2>On this page</h2>
      <ul>{links.map(({ id, title }) => <li key={id}>
        <Link className="text-link" to={{ hash: "#" + id }} state={archiveState} replace>{title}</Link>
      </li>)}</ul>
    </nav>
    {sections.map(section => <section className="project-study-section" key={section.id} aria-labelledby={section.id}>
      <h2 className="record-title professional-subheading" id={section.id} tabIndex={-1}>{section.title}</h2>
      {section.paragraphs?.map(paragraph => <p key={paragraph} className="copy">{paragraph}</p>)}
      {section.items?.length ? <ul className="project-study-milestones">
        {section.items.map(item => <li key={item}>{item}</li>)}
      </ul> : null}
      {section.steps?.length ? <EngineeringWorkflow slug="" steps={section.steps} /> : null}
    </section>)}
  </>;
}

function StudyUnavailable() {
  return <section className="project-study-section">
    <h2 className="record-title professional-subheading">Case study unavailable</h2>
    <p className="copy">Reload this page to try loading the engineering sections again.</p>
  </section>;
}

const narratives = new Map(Object.entries(caseStudyLoaders).map(([slug, load]) => [
  slug,
  lazy(async () => {
    try {
      const { sections } = await load();
      return { default: (props: StudyLinks) => <StudyContent {...props} sections={sections} /> };
    } catch {
      return { default: StudyUnavailable };
    }
  }),
]));

export default function ProjectDetail() {
  const { slug } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const fromArchive = state?.fromProjectArchive === true;
  const archiveSearch = fromArchive && typeof state.archiveSearch === "string" && state.archiveSearch.startsWith("?") ? state.archiveSearch : "";
  const project = slug ? bySlug.get(slug) : undefined;
  usePageSeo(project && `${project.title} | Kaushik Yellanki`, project?.description,
    project && !project.limited ? `/project/${project.slug}` : null);

  if (!project) return <NotFound title="Project not found" to="/projects" label="All Projects" />;
  const Narrative = narratives.get(project.slug);
  const { classification } = project;
  const context = [...classification.origin.map(value => projectTaxonomy.origin[value]),
    ...classification.status.filter(value => value !== "unspecified").map(value => projectTaxonomy.status[value])];
  const related = (project.related ?? []).map(id => bySlug.get(id)).filter(entry => entry !== undefined);
  const backToArchive = fromArchive || !project.featured;
  const relatedEvents = eventCatalog.filter(event => event.project === project.slug);
  const writing = publications.filter(item => item.related === `/project/${project.slug}`);

  return <DetailLayout back={backToArchive ? `/projects${archiveSearch}` : "/#projects"} label={backToArchive ? "Back to All Projects" : "Selected work"}
    onBack={fromArchive ? event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(-1);
    } : undefined}>
    <header className="detail-heading project-study-heading">
      <p className="eyebrow">Project case study</p>
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{project.title}</h1>
      <p className="prose-lead">{project.description}</p>
      {(context.length > 0 || project.date) && <p className="project-study-meta">{[...context, project.date?.label].filter(Boolean).join(" · ")}</p>}
      {project.technologies.length > 0 && <ul className="project-tech-tags" aria-label="Technologies">
        {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
      </ul>}
      {project.references && <div className="project-links project-study-links">
        {project.references.map(reference => <a key={reference.url} className="text-link" href={reference.url} target="_blank" rel="noopener noreferrer"
          onClick={() => trackEvent("project_outbound_click", { location: "project_detail", project_slug: project.slug, destination: reference.kind === "source" ? "github" : reference.kind === "demo" ? "live_demo" : "reference" })}>
          {reference.label}{reference.license && ` · ${reference.license}`} <ArrowUpRight size={15} aria-hidden="true" />
        </a>)}
      </div>}
      {project.unavailableDemo && <p className="muted mt-2">The hosted demo is currently unavailable.</p>}
    </header>
    {project.media?.map(screenshot => <ProjectScreenshotFigure key={screenshot.file} screenshot={screenshot} />)}
    <EngineeringWorkflow slug={project.slug} />
    {Narrative ? <Narrative events={Boolean(project.events?.length)} relatedEvents={relatedEvents.length > 0} relatedWriting={writing.length > 0}
      related={related.length > 0} archiveState={state} /> : <StudyUnavailable />}
    {project.events?.length ? <section className="project-study-section" aria-labelledby="event-context">
      <h2 className="record-title professional-subheading" id="event-context" tabIndex={-1}>Event context</h2>
      <ul className="project-context-list">
        {project.events.map(event => <li key={event.name}>
          <h3>{event.url ? <a className="text-link" href={event.url} target="_blank" rel="noopener noreferrer">{event.name}<ArrowUpRight size={15} aria-hidden="true" /></a> : event.name}</h3>
          <p className="copy">{event.context}</p>
        </li>)}
      </ul>
    </section> : null}
    {relatedEvents.length > 0 && <section className="project-study-section" aria-labelledby="related-events">
      <h2 className="record-title professional-subheading" id="related-events" tabIndex={-1}>Related events</h2>
      <ul className="project-context-list">{relatedEvents.map(event => <li key={event.id}>
        <Link className="text-link" to={"/event/" + event.slug}>{event.title}</Link>
      </li>)}</ul>
    </section>}
    {writing.length > 0 && <section className="project-study-section" aria-labelledby="related-writing">
      <h2 className="record-title professional-subheading" id="related-writing">Related writing</h2>
      <ul className="project-context-list">{writing.map(item => <li key={item.id}>
        <Link className="text-link" to={`/writing#${item.id}`}>{item.title}</Link>
      </li>)}</ul>
    </section>}
    {related.length > 0 && <section className="project-study-section" aria-labelledby="related-work">
      <h2 className="record-title professional-subheading" id="related-work" tabIndex={-1}>Related work</h2>
      <ul className="project-context-list">
        {related.map(entry => <li key={entry.slug}><h3><Link className="text-link" to={`/project/${entry.slug}`}>{entry.title}</Link></h3>
          <p className="copy">{entry.description}</p></li>)}
      </ul>
    </section>}
    {!backToArchive && <Link className="text-link project-archive-return" to="/projects">Explore All Work</Link>}
  </DetailLayout>;
}
