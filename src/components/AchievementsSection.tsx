import { ArrowUpRight, Award } from "lucide-react";
import { achievements } from "@/data/careerRecords";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "react-router-dom";

export default function AchievementsSection() {
  return <div className="wrap band">
    <SectionHeading title="Achievements">
      <Link className="text-link" to="/#writing">Read my technical writing <ArrowUpRight size={15} aria-hidden="true" /></Link>
    </SectionHeading>
    <div className="achievement-grid">
      {achievements.map(entry => <article className="record-card achievement-card golden-surface" key={entry.title}>
        <div className="achievement-meta">
          <span className="record-icon" aria-hidden="true"><Award size={21} /></span>
          <time className="meta" dateTime={entry.year}>{entry.year}</time>
        </div>
        <h3 className="record-title">{entry.title}</h3>
        <p className="copy">{entry.description}</p>
        {entry.link && <a href={entry.link} target="_blank" rel="noopener noreferrer" className="text-link"
          aria-label={"View related work for " + entry.title}>View Related Work <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </article>)}
    </div>
  </div>;
}
