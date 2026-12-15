import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { publications, publicationCategories } from "@/data/publications";
import { usePageSeo } from "@/utils/seo";
import { trackEvent } from "@/utils/analytics";
import "./writing.css";

const title = "Technical Writing and Reflections";
const intro = "I write about how I build software, what I learn from engineering projects, and the ideas and conversations I take away from technology communities.";

export default function WritingPage() {
  usePageSeo(`${title} | Kaushik Yellanki`, intro, "/writing");

  return <div className="wrap reading-page writing-page">
    <header className="writing-heading">
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{title}</h1>
      <p className="copy">{intro}</p>
    </header>
    {Object.entries(publicationCategories).map(([category, label]) => <section className="writing-group" key={category} aria-labelledby={`writing-${category}`}>
      <h2 className="professional-subheading" id={`writing-${category}`}>{label}</h2>
      <ul className="writing-list">
        {publications.filter(item => item.category === category).map(({ id, title, venue, summary, href, related, date }) =>
          <li key={id} className="publication-card" id={id} tabIndex={-1}>
            <article>
              <p className="meta">{venue}{date && <> · <time dateTime={date.iso}>{date.label}</time></>}</p>
              <h3 className="record-title">{title}</h3>
              {summary && <p className="copy">{summary}</p>}
              <div className="actions">
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-link"
                  onClick={() => trackEvent("writing_interaction", { action: "writing_link", destination: venue === "Medium" ? "medium" : venue === "Dev.to" ? "devto" : "reference" })}
                  aria-label={`Read ${title} on ${venue}`}>Read on {venue} <ArrowUpRight size={15} aria-hidden="true" /></a>
                {related && <Link className="text-link" to={related}
                  onClick={() => trackEvent("writing_interaction", { action: "related_link" })}>{related.startsWith("/event/") ? "Related event" : "Related case study"}</Link>}
              </div>
            </article>
          </li>)}
      </ul>
    </section>)}
  </div>;
}
