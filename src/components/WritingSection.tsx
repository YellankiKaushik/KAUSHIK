import { ArrowUpRight, PenLine } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { publications } from "@/data/publications";

export default function WritingSection() {
  return <div className="wrap band">
    <SectionHeading id="writing-title" title="Technical writing and reflections" />
    <div className="record-stack">
      {publications.map(({ id, title, venue, summary, href, related }) => <article
        className="record-card publication-card golden-surface" key={id}>
        <span className="record-icon" aria-hidden="true"><PenLine size={20} /></span>
        <div className="record-card-content">
          <p className="meta">{venue}</p>
          <h3 className="record-title">{title}</h3>
          {summary && <p className="copy">{summary}</p>}
          <div className="actions">
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-link"
              aria-label={`Read ${title} on ${venue}`}>Read on {venue} <ArrowUpRight size={15} aria-hidden="true" /></a>
            {related && <Link className="text-link" to={related}>{related.startsWith("/event/") ? "Related event" : "Related case study"}</Link>}
          </div>
        </div>
      </article>)}
    </div>
  </div>;
}
