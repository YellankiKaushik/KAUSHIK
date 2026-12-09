import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ChallengeEvidence, ChallengeMetadata } from "@/components/ChallengeEvidence";
import { DetailLayout } from "@/components/DetailContent";
import { sortedChallenges, verifiedChallenges, type ChallengeParticipation } from "@/data/challenges";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";

function ChallengeLink({ challenge }: { challenge: ChallengeParticipation }) {
  return <Link className="text-link" to={"/challenges/" + challenge.slug}
    aria-label={"Read details for " + challenge.title}
    onClick={() => trackEvent("challenge_detail_click", {
      location: "challenge_overview", challenge_slug: challenge.slug, challenge_title: challenge.title,
    })}>
    Read details <ArrowRight size={15} aria-hidden="true" />
  </Link>;
}

export default function ChallengeOverview() {
  useEffect(() => {
    setPageSeo("Challenge & Participation Experience | Kaushik Yellanki",
      "Kaushik Yellanki's hackathon builds and challenge participation, with project details and links to available evidence.",
      "/experience/challenge-participation");
    trackEvent("challenge_overview_view", { challenge_count: sortedChallenges.length });
  }, []);

  const pending = sortedChallenges.filter(challenge => challenge.dataStatus === "needs-details");

  return <DetailLayout back="/#experience" label="Experience">
    <header className="detail-heading">
      <p className="eyebrow">Experience</p>
      <h1 className="page-title professional-heading">Challenges &amp; participation</h1>
      <p className="prose-lead">I’ve used challenges to explore farm advisory workflows, simulated crowd routing and voice-first planning. These are the builds I can describe, with source or demos where available.</p>
      <Link className="text-link mt-4" to="/events?type=hackathon&type=buildathon&type=technical-competition&type=developer-program">
        Explore competitions and builds <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </header>
    <section aria-labelledby="challenge-builds">
      <h2 className="professional-heading professional-subheading" id="challenge-builds">Documented builds</h2>
      {verifiedChallenges.map(challenge => <article className="challenge-record golden-surface" key={challenge.slug}>
        <ChallengeMetadata challenge={challenge} />
        <h3 className="record-title">{challenge.title}</h3>
        <p className="copy">{challenge.summary}</p>
        <p className="challenge-status">{challenge.status}</p>
        <ChallengeLink challenge={challenge} />
        <ChallengeEvidence challenge={challenge} location="challenge_overview" />
      </article>)}
    </section>
    <section className="challenge-pending" aria-labelledby="challenge-pending">
      <h2 className="professional-heading professional-subheading" id="challenge-pending">Details being documented</h2>
      <p className="copy">These entries have limited public information. Each page shows the context currently available.</p>
      {pending.map(challenge => <article className="challenge-record compact golden-surface" key={challenge.slug}>
        <div><h3 className="record-title">{challenge.title}</h3><ChallengeMetadata challenge={challenge} /></div>
        <ChallengeLink challenge={challenge} />
      </article>)}
    </section>
  </DetailLayout>;
}
