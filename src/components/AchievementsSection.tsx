import { ArrowUpRight, ChevronDown, ClipboardCheck, GitPullRequest, Presentation, Send, Sparkles, Users } from "lucide-react";
import { achievements, type Achievement } from "@/data/careerRecords";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "react-router-dom";

const icons = {
  Showcase: Sparkles,
  Presentation,
  "Community organizing": Users,
  "Project submission": Send,
  "Open-source contribution": GitPullRequest,
  Delivery: ClipboardCheck,
} satisfies Record<Achievement["category"], typeof Sparkles>;

function AchievementCard({ entry }: { entry: Achievement }) {
  const Icon = icons[entry.category];
  return <article className="record-card achievement-card golden-surface" id={entry.id}>
    <div className="achievement-meta">
      <span className="record-icon" aria-hidden="true"><Icon size={20} /></span>
      <p className="meta">{entry.category} · <time dateTime={entry.year}>{entry.year}</time></p>
    </div>
    <h3 className="record-title">{entry.title}</h3>
    <p className="meta achievement-organizer">{entry.organizer}</p>
    <p className="copy">{entry.description}</p>
    <div className="achievement-links">
      <Link to={entry.related.to} className="text-link">{entry.related.label} <ArrowUpRight size={15} aria-hidden="true" /></Link>
      {entry.evidence && <a href={entry.evidence.url} target="_blank" rel="noopener noreferrer" className="text-link">
        {entry.evidence.label} <ArrowUpRight size={15} aria-hidden="true" />
      </a>}
    </div>
  </article>;
}

export default function AchievementsSection() {
  const featured = achievements.filter(entry => entry.featured);
  const additional = achievements.filter(entry => !entry.featured);
  return <div className="wrap band">
    <SectionHeading title="Achievements">
      <Link className="text-link" to="/writing">Read my technical writing <ArrowUpRight size={15} aria-hidden="true" /></Link>
    </SectionHeading>
    <div className="achievement-grid">
      {featured.map(entry => <AchievementCard entry={entry} key={entry.id} />)}
    </div>
    <details className="achievement-more">
      <summary>More milestones <ChevronDown size={18} aria-hidden="true" /></summary>
      <div className="achievement-grid">
        {additional.map(entry => <AchievementCard entry={entry} key={entry.id} />)}
      </div>
    </details>
  </div>;
}
