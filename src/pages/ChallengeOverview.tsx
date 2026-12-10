import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { DetailLayout } from "@/components/DetailContent";
import { competitionJourney } from "@/data/competitionJourney";
import { sortedChallenges } from "@/data/challenges";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";
import "./projects.css";

const description = "I use engineering challenges to turn scoped problems into prototypes, test how they behave and explain the decisions behind them.";

export default function ChallengeOverview() {
  useEffect(() => {
    setPageSeo("Challenge & Participation Experience | Kaushik Yellanki", description, "/experience/challenge-participation");
    trackEvent("challenge_overview_view", { challenge_count: competitionJourney.length });
  }, []);

  return <DetailLayout back="/experience" label="Professional journey">
    <header className="detail-heading">
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>Challenges &amp; participation</h1>
      <p className="prose-lead">{description}</p>
      <Link className="text-link mt-4" to="/events?type=hackathon&type=buildathon&type=technical-competition&type=developer-program">
        Explore competitions and builds <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </header>
    <section className="project-study-section" aria-labelledby="my-building-process">
      <h2 className="record-title professional-subheading" id="my-building-process">How I approach a challenge</h2>
      <p className="copy">The opportunities here came from online briefs, campus and developer events, and a technical course. When a brief is broad, I look for a decision the user needs to make. For PromptWars, that meant helping a visitor compare routes or a new voter see the next step. For LoadGuard 3D, it meant separating an agent's proposal from the operator's approval.</p>
      <p className="copy">My projects show different ways of testing the first useful slice. I used simulated scenarios for crowd routing, rules for timed data challenges, and structured output for a software planning capstone. A demo or source walkthrough lets me explain the boundary between what works in the prototype and what would need validation in real use.</p>
      <p className="copy">I also use events to revisit earlier work. I adapted SchemeSeva for a later build and carried the first Vishwas Khata ledger workflow into a separate Hyderabad edition. Some ideas stayed as personal prototypes. Others produced submissions, presentations or feedback that shaped the next version.</p>
    </section>
    <section className="project-study-section" aria-labelledby="challenge-builds">
      <h2 className="record-title professional-subheading" id="challenge-builds">Competition history</h2>
      {competitionJourney.map(({ event, path, project }) => {
        const title = sortedChallenges.find(challenge => challenge.slug === event.challenge)?.title ?? event.title;
        return <article className="challenge-record golden-surface" key={event.id}>
          <p className="meta">{[event.dateLabel, event.format, event.role.join(" / ")].filter(Boolean).join(" · ")}</p>
          <h3 className="record-title">{title}</h3>
          <p className="copy">{event.description}</p>
          <div className="actions">
            <Link className="text-link" to={path} aria-label={"Read details for " + title}
              onClick={() => trackEvent("challenge_detail_click", {
                location: "challenge_overview", challenge_slug: path.split("/").at(-1), challenge_title: title,
              })}>Read details <ArrowRight size={15} aria-hidden="true" /></Link>
            {project && <Link className="text-link" to={"/project/" + project.slug}>{project.title}</Link>}
          </div>
        </article>;
      })}
    </section>
    <section className="project-study-section" aria-labelledby="related-independent-work">
      <h2 className="record-title professional-subheading" id="related-independent-work">Related independent work</h2>
      <p className="copy">I explored release traceability beyond contests with Granular Git Commit Push and built a local repository exploration tool in Codebase Architect.</p>
      <ul className="event-context-links">
        <li><Link className="text-link" to="/project/granular-git-commit-push">Granular Git Commit Push</Link></li>
        <li><Link className="text-link" to="/project/codebase-architect">Codebase Architect</Link></li>
      </ul>
    </section>
  </DetailLayout>;
}
