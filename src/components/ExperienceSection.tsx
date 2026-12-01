import { ArrowRight, CalendarDays, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/data/experiences";
import { trackEvent } from "@/utils/analytics";
import edunetLogo from "@/assets/logos/edunet-logo.png";
import crowdsourceLogo from "@/assets/logos/crowdsourcevbit.jpg";
import aashayLogo from "@/assets/logos/Aashayvbit.jpg";
import uptoskillsLogo from "@/assets/logos/uptoskills.png";

const logos: Record<string, string> = {
  "uptoskills-ai-research": uptoskillsLogo,
  "edunet-ai-engineer": edunetLogo,
  "crowdsource-marketing": crowdsourceLogo,
  "aashay-social-media": aashayLogo,
};

const activity: Record<string, string> = {
  "challenge-participation": "Hackathons and challenges",
  "uptoskills-ai-research": "Internship",
  "edunet-ai-engineer": "Tech Saksham program",
  "crowdsource-marketing": "Student community",
  "aashay-social-media": "Student community",
};

export default function ExperienceSection() {
  return <div className="wrap band">
    <SectionHeading title="Experience" />
    <div className="record-stack">
      {experiences.map(entry => {
        const challenge = entry.linktype === "challenge";
        const logo = logos[entry.slug];
        return <article key={entry.slug} className="record-card experience-card golden-surface">
          <span className="record-icon" aria-hidden="true">
            {logo ? <img src={logo} alt="" loading="lazy" width={34} height={34} /> : <Trophy size={23} />}
          </span>
          <div className="record-card-content">
            <h3 className="record-title">{entry.title}</h3>
            <div className="record-meta">
              <span className="record-organization">{entry.company}</span>
              <span><CalendarDays size={15} aria-hidden="true" />{entry.period}</span>
              {activity[entry.slug] && <span>{activity[entry.slug]}</span>}
            </div>
            <p className="copy">{entry.description}</p>
            <ul className="skills-pills" role="list" aria-label="Relevant skills">
              {entry.skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
            <Link className="text-link" to={entry.detailRoute || "/experience/" + entry.slug}
              aria-label={challenge ? "Explore challenges" : "View details for " + entry.title}
              onClick={() => trackEvent(challenge ? "challenge_experience_click" : "experience_detail_click", {
                location: "experience_section", experience_slug: entry.slug, experience_title: entry.title, company: entry.company,
              })}>{challenge ? "Explore challenges" : "View Details"} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </article>;
      })}
    </div>
  </div>;
}
