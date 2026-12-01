import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { challengeProofLinkKeys, getChallengeProofLink, type ChallengeParticipation, type ChallengeProofLinkKey } from "@/data/challenges";
import { trackEvent } from "@/utils/analytics";

const proofLabels: Record<ChallengeProofLinkKey, [string, string]> = {
  githubUrl: ["Source code", "challenge_github_click"],
  liveUrl: ["Live prototype", "challenge_live_click"],
  mediumUrl: ["Medium write-up", "challenge_medium_click"],
  devtoUrl: ["Dev.to write-up", "challenge_devto_click"],
  certificateUrl: ["Certificate", "challenge_certificate_click"],
  participationUrl: ["Event information", "challenge_participation_click"],
  linkedinPostUrl: ["LinkedIn post", "challenge_linkedin_post_click"],
  socialPostUrl: ["Public post", "challenge_social_post_click"],
  projectUrl: ["Related case study", "challenge_project_click"],
};

export function ChallengeMetadata({ challenge }: { challenge: ChallengeParticipation }) {
  const platform = challenge.organizer && challenge.platform?.includes(challenge.organizer)
    ? challenge.platform : [challenge.organizer, challenge.platform].filter(Boolean).join(" / ");
  const timing = challenge.date || (challenge.timeframe !== "Time-bound hackathon build" ? challenge.timeframe : null);
  return <p className="meta">{[challenge.category, platform, timing].filter(Boolean).join(" · ")}</p>;
}

export function ChallengeEvidence({ challenge, location }: {
  challenge: ChallengeParticipation;
  location: "challenge_overview" | "challenge_detail";
}) {
  const links = challengeProofLinkKeys.flatMap(key => {
    const href = getChallengeProofLink(challenge, key);
    return href ? [{ key, href, meta: proofLabels[key] }] : [];
  });

  if (!links.length) return null;

  return <ul className="challenge-links">
    {links.map(({ key, href, meta: [label, eventName] }) => {
      const handleClick = () => {
        trackEvent(eventName, { location, challenge_slug: challenge.slug, challenge_title: challenge.title });
        if (location === "challenge_detail" && key === "projectUrl" && challenge.relatedProjectSlug) {
          trackEvent("challenge_related_project_click", {
            location, challenge_slug: challenge.slug, project_slug: challenge.relatedProjectSlug,
          });
        }
      };

      return <li key={key}>{href.startsWith("/") ?
        <Link className="text-link" to={href} onClick={handleClick}>{label}</Link> :
        <a className="text-link" href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick}>
          {label} <ArrowUpRight size={14} aria-hidden="true" />
        </a>}
      </li>;
    })}
  </ul>;
}
