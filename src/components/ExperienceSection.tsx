import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/data/experiences";
import { trackEvent } from "@/utils/analytics";

const activity: Record<string, string> = {
  "challenge-participation": "Hackathons and challenges",
  "uptoskills-ai-research": "Internship",
  "edunet-ai-engineer": "Tech Saksham program",
  "crowdsource-marketing": "Student community",
  "aashay-social-media": "Student community",
};

export default function ExperienceSection() {
  return <div className="band soft"><div className="wrap">
    <SectionHeading title="Experience" />
    {experiences.map(entry => <article key={entry.slug} className="record-row golden-surface">
      <div className="role-label self-start">{entry.logo && <img src={entry.logo} alt="" loading="lazy" width={42} height={42}/>}
        <div><p className="meta">{activity[entry.slug]}</p><p>{entry.company}</p><p className="meta">{entry.period}</p></div>
      </div>
      <div><h3 className={entry.linktype === "challenge" ? "record-title professional-subheading" : "record-title"}>{entry.title}</h3><p className="copy record-summary">{entry.description}</p>
        <Link className="text-link" to={entry.detailRoute || "/experience/" + entry.slug}
          onClick={() => trackEvent(entry.linktype === "challenge" ? "challenge_experience_click" : "experience_detail_click", {
            location: "experience_section", experience_slug: entry.slug, experience_title: entry.title, company: entry.company,
          })}>{entry.linktype === "challenge" ? "Explore challenges" : "View role and work"} <ArrowRight size={15} /></Link>
      </div>
    </article>)}
  </div></div>;
}
