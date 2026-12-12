import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { DetailLayout } from "@/components/DetailContent";
import { eventBySlug, eventCatalog } from "@/data/eventCatalog";
import { publications } from "@/data/publications";
import { projectCatalog } from "@/data/projectCatalog";
import { challengePath, type EventChapter, type EventPhoto } from "@/data/eventTypes";
import { getEventPhotoFile } from "@/utils/eventMedia";
import { focusAnchor } from "@/utils/anchorScroll";
import { setPageSeo } from "@/utils/seo";
import NotFound from "./NotFound";
import "./projects.css";
import "./community.css";

function NarrativeContent({ chapters }: { chapters: readonly EventChapter[] }) {
  const { hash, state } = useLocation();

  useEffect(() => {
    // A fragment from a direct URL may arrive before the article chunk.
    const target = document.getElementById(hash.slice(1));
    if (target && document.activeElement !== target) focusAnchor(target, false);
  }, [hash]);

  return <>
    {chapters.length > 2 && <nav className="project-study-nav event-chapter-nav" aria-label="On this page">
      <h2>On this page</h2>
      <ul>{chapters.map(chapter => <li key={chapter.id}>
        <Link className="text-link" to={{ hash: "#" + chapter.id }} state={state} replace>{chapter.title}</Link>
      </li>)}</ul>
    </nav>}
    {chapters.map(chapter => <section className="project-study-section" key={chapter.id} aria-labelledby={chapter.id}>
      <h2 className="record-title professional-subheading" id={chapter.id} tabIndex={-1}>{chapter.title}</h2>
      {chapter.paragraphs.map(paragraph => <p className="copy" key={paragraph}>{paragraph}</p>)}
    </section>)}
  </>;
}

const loaders = import.meta.glob<readonly EventChapter[]>("../data/event-narratives/*.json", { import: "default" });
const articles = new Map(Object.entries(loaders).map(([path, load]) => [
  path.split("/").at(-1)?.replace(/\.json$/, ""),
  lazy(async () => {
    try {
      const chapters = await load();
      return { default: () => <NarrativeContent chapters={chapters} /> };
    } catch {
      return { default: () => <p className="copy">The event narrative could not be loaded. Try refreshing the page.</p> };
    }
  }),
]));

const availablePhotos = new Set(Object.keys(import.meta.glob("/public/events/media/**/*.{avif,jpeg,jpg,png,webp}"))
  .map(path => path.replace("/public/events/media/", "")));

function EventPhotoGallery({ photos }: { photos: readonly EventPhoto[] }) {
  const [unavailable, setUnavailable] = useState<readonly string[]>([]);
  const visible = photos.filter(photo => !unavailable.includes(photo.file));
  if (visible.length === 0) return null;

  return <section className="project-study-section" aria-labelledby="event-photos">
    <h2 className="record-title professional-subheading" id="event-photos" tabIndex={-1}>Event photographs</h2>
    {visible.map(photo => <figure className="event-photo" key={photo.file}>
      <img src={import.meta.env.BASE_URL + "events/media/" + photo.file} alt={photo.alt}
        width={photo.width} height={photo.height} loading="lazy" decoding="async"
        onError={() => setUnavailable(current => [...current, photo.file])} />
      <figcaption className="meta">{photo.caption} · {photo.credit}</figcaption>
    </figure>)}
  </section>;
}

export default function EventDetail() {
  const { slug } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const event = slug ? eventBySlug.get(slug) : undefined;
  const fromArchive = state?.fromEventArchive === true;
  const archiveSearch = fromArchive && typeof state.archiveSearch === "string" && state.archiveSearch.startsWith("?") ? state.archiveSearch : "";

  useEffect(() => {
    if (event) setPageSeo(event.title + " | Kaushik Yellanki", event.description, "/event/" + event.slug);
  }, [event]);

  if (!event) return <NotFound title="Event not found" to="/events" label="Explore All Events" />;
  const Article = articles.get(event.slug);
  const challenge = challengePath(event);
  const project = projectCatalog.find(project => project.slug === event.project);
  const writing = publications.find(item => item.related === `/event/${event.slug}`);
  const related = eventCatalog.filter(item => item.id !== event.id &&
    (event.relatedEvents?.includes(item.slug) || (event.project && item.project === event.project)));
  const photos = (event.photos ?? []).filter(photo => {
    const file = getEventPhotoFile(photo.file);
    return file !== undefined && availablePhotos.has(file);
  });

  return <DetailLayout back={"/events" + archiveSearch} label="Back to Explore All Events"
    onBack={fromArchive ? click => {
      if (click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return;
      click.preventDefault();
      navigate(-1);
    } : undefined}>
    <header className="detail-heading project-study-heading event-detail-heading">
      <p className="eyebrow">{event.type.join(" · ")}</p>
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{event.title}</h1>
      <p className="prose-lead">{event.description}</p>
      <dl className="event-detail-meta">
        {event.dateLabel && <div><dt>When</dt><dd><time dateTime={event.date}>{event.dateLabel}</time></dd></div>}
        {(event.city || event.venue || event.format !== "Unspecified") && <div><dt>Where</dt>
          <dd>{[event.venue, event.city, event.format === "Unspecified" ? undefined : event.format].filter(Boolean).join(" · ")}</dd>
        </div>}
        <div><dt>Organizer</dt><dd>{event.organizer}</dd></div>
        <div><dt>Participation</dt><dd>{event.role.join(" · ")} <span>{event.evidence}</span></dd></div>
      </dl>
      <ul className="project-tech-tags" aria-label="Topics and technologies">
        {[...new Set([...event.topic, ...event.technology])].map(label => <li key={label}>{label}</li>)}
      </ul>
    </header>
    {Article && <Suspense fallback={<p className="meta" role="status">Loading event narrative…</p>}><Article /></Suspense>}
    {photos.length > 0 && <EventPhotoGallery key={event.id} photos={photos} />}
    {(project || related.length > 0 || event.source || event.references?.length || event.publication || writing || challenge) &&
      <section className="project-study-section" aria-labelledby="references">
        <h2 className="record-title professional-subheading" id="references" tabIndex={-1}>Related work and references</h2>
        <ul className="event-context-links">
          {project && <li><Link className="text-link" to={"/project/" + project.slug}>{project.title} case study</Link></li>}
          {related.map(entry => <li key={entry.id}><Link className="text-link" to={"/event/" + entry.slug}>{entry.title}</Link></li>)}
          {challenge && <li><Link className="text-link" to={challenge}>Challenge profile</Link></li>}
          {event.source && <li><a className="text-link" href={event.source} target="_blank" rel="noopener noreferrer">Organizer reference <ArrowUpRight size={15} aria-hidden="true" /></a></li>}
          {event.references?.map(reference => <li key={reference.url}>
            <a className="text-link" href={reference.url} target="_blank" rel="noopener noreferrer">
              {reference.label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </li>)}
          {event.publication && <li><a className="text-link" href={event.publication} target="_blank" rel="noopener noreferrer">My LinkedIn recap <ArrowUpRight size={15} aria-hidden="true" /></a></li>}
          {writing && <li><Link className="text-link" to={`/writing#${writing.id}`}>Find this recap in Technical Writing</Link></li>}
        </ul>
      </section>}
  </DetailLayout>;
}
