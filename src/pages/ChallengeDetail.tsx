import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { eventCatalog } from "@/data/eventCatalog";
import { ChallengeEvidence, ChallengeMetadata } from "@/components/ChallengeEvidence";
import { DetailLayout, DetailSection } from "@/components/DetailContent";
import { challengeProofLinkKeys, getChallengeProofLink, sortedChallenges } from "@/data/challenges";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";
import NotFound from "./NotFound";

const overview = "/experience/challenge-participation";

export default function ChallengeDetail() {
  const { slug } = useParams();
  const challenge = sortedChallenges.find(item => item.slug === slug);

  useEffect(() => {
    if (!challenge) return;
    setPageSeo(challenge.title + " | Challenge Participation | Kaushik Yellanki",
      challenge.summary, challenge.dataStatus === "verified" ? "/challenges/" + challenge.slug : null);
    trackEvent("challenge_detail_view", {
      challenge_slug: challenge.slug, challenge_title: challenge.title, data_status: challenge.dataStatus,
    });
  }, [challenge]);

  if (!challenge) return <NotFound title="Challenge not found" to={overview} label="Challenges & participation" />;

  const event = eventCatalog.find(item => item.challenge === challenge.slug);
  const documented = challenge.dataStatus === "verified";
  const hasLinks = challengeProofLinkKeys.some(key => getChallengeProofLink(challenge, key));

  return <DetailLayout back={overview} label="Challenges & participation">
    <header className="detail-heading">
      <p className="eyebrow">{documented ? "Challenge build" : "Details being documented"}</p>
      <h1 className="page-title professional-heading">{challenge.title}</h1>
      <ChallengeMetadata challenge={challenge} />
      <p className="copy record-summary">{documented ? challenge.summary : "The project, role and outcome have yet to be documented publicly."}</p>
    </header>
    {event && <p className="copy mb-4"><Link className="text-link" to={"/event/" + event.slug}>Read the event narrative</Link></p>}
    {hasLinks && <section className="challenge-proof golden-surface">
      <h2 className="professional-heading professional-subheading">Project and event links</h2>
      <ChallengeEvidence challenge={challenge} location="challenge_detail" />
    </section>}
    {documented && <>
      <DetailSection title="The problem" content={challenge.problemStatement} />
      <DetailSection title="What I built" content={challenge.whatIBuilt} />
      <DetailSection title="My role" content={challenge.myRole} />
      <DetailSection title="Outcome" content={challenge.outcome} />
      <DetailSection title="What I learned" content={challenge.learnings} />
      <DetailSection title="Technology and methods" content={challenge.technologies.join(" · ")} />
      <DetailSection title="Skills demonstrated" content={challenge.skillsDemonstrated.join(" · ")} />
    </>}
  </DetailLayout>;
}
