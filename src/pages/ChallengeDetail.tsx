import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { competitionJourney } from "@/data/competitionJourney";
import challengeNarratives from "@/data/challengeNarratives.json" with { type: "json" };
import { ChallengeEvidence, ChallengeMetadata } from "@/components/ChallengeEvidence";
import { DetailLayout } from "@/components/DetailContent";
import ReadingChapters from "@/components/ReadingChapters";
import EngineeringWorkflow from "@/components/EngineeringWorkflow";
import ProjectScreenshotFigure from "@/components/ProjectScreenshotFigure";
import { sortedChallenges } from "@/data/challenges";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";
import NotFound from "./NotFound";
import "./projects.css";

const overview = "/experience/challenge-participation";
const narratives: Readonly<Record<string, { status: string; problem: string; approach: string; outcome: string }>> = challengeNarratives;

export default function ChallengeDetail() {
  const { slug } = useParams();
  const entry = competitionJourney.find(item => item.event.slug === slug || item.path === "/challenges/" + slug);
  const legacy = sortedChallenges.find(item => item.slug === slug);
  const title = legacy?.title ?? entry?.event.title;
  const intro = entry?.event.description ?? legacy?.summary;

  useEffect(() => {
    if (!title || !intro) return;
    setPageSeo(title + " | Challenge Participation | Kaushik Yellanki", intro, entry?.path ?? null);
    trackEvent("challenge_detail_view", {
      challenge_slug: slug, challenge_title: title, data_status: entry?.event.evidence ?? legacy?.dataStatus,
    });
  }, [entry, intro, legacy, slug, title]);

  if (!title) return <NotFound title="Challenge not found" to={overview} label="Challenges & participation" />;

  if (!entry) return <DetailLayout back={overview} label="Challenges & participation">
    <header className="detail-heading">
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{title}</h1>
      {legacy && <ChallengeMetadata challenge={legacy} />}
      <p className="prose-lead">This earlier portfolio entry has limited documented information. The competition history lists the individual editions with public project or event context.</p>
    </header>
    <Link className="text-link" to={overview}>Explore the competition history</Link>
  </DetailLayout>;

  const { event, project } = entry;
  const screenshot = project?.media?.find(item => item.eventSlug === event.slug);
  const narrative = narratives[event.slug];
  const chapters = narrative ? [
    { id: "problem-and-motivation", title: "Problem and motivation", paragraphs: [narrative.problem] },
    { id: "approach-and-implementation", title: "Approach and implementation", paragraphs: [narrative.approach] },
    { id: "outcome-and-applications", title: "Outcome and practical applications", paragraphs: [narrative.outcome] },
  ] : [];

  const sources = (project?.references ?? []).filter(reference =>
    reference.kind === "source" || reference.kind === "demo");
  return <DetailLayout back={overview} label="Challenges & participation">
    <header className="detail-heading project-study-heading">
      <p className="eyebrow">{event.type.join(" / ")}</p>
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{title}</h1>
      <p className="project-study-meta">{[event.organizer, event.dateLabel, event.format, event.city].filter(Boolean).join(" · ")}</p>
      <p className="prose-lead">{intro}</p>
      {narrative && <p className="challenge-status">{narrative.status}</p>}
    </header>
    {screenshot && <ProjectScreenshotFigure key={screenshot.file} screenshot={screenshot} />}
    {project && event.slug !== "paytm-build-for-india-bengaluru-2026-10" && <EngineeringWorkflow slug={project.slug} />}
    <ReadingChapters chapters={chapters} />
    <section className="project-study-section" aria-labelledby="challenge-links">
      <h2 className="record-title professional-subheading" id="challenge-links">Project and event evidence</h2>
      <ul className="event-context-links">
        <li><Link className="text-link" to={"/event/" + event.slug}>{event.title} event narrative</Link></li>
        {project && <li><Link className="text-link" to={"/project/" + project.slug}>{project.title} case study</Link></li>}
        {!legacy && sources.map(source => <li key={source.url}>
          <a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </li>)}
      </ul>
      {legacy && <ChallengeEvidence challenge={legacy} location="challenge_detail" />}
    </section>
  </DetailLayout>;
}
