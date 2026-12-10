import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { experienceDetails } from "@/data/experiences";
import { experienceNarratives } from "@/data/experienceNarratives";
import { DetailLayout } from "@/components/DetailContent";
import ReadingChapters from "@/components/ReadingChapters";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";
import NotFound from "./NotFound";
import "./projects.css";

export default function ExperienceDetail() {
  const { slug } = useParams();
  const role = experienceDetails.find(entry => entry.slug === slug);
  useEffect(() => {
    if (role) setPageSeo(role.title + " | Kaushik Yellanki", role.description, "/experience/" + role.slug);
  }, [role]);

  if (!role) return <NotFound title="Experience not found" to="/experience" label="Professional journey" />;

  const { chapters, references, related } = experienceNarratives[role.slug];

  return <DetailLayout back="/experience" label="Professional journey">
    <header className="detail-heading project-study-heading">
      <p className="eyebrow">{role.company}</p>
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{role.title}</h1>
      <p className="project-study-meta">{[role.engagement, role.period].filter(Boolean).join(" · ")}</p>
      <p className="prose-lead">{role.description}</p>
    </header>
    <ReadingChapters chapters={chapters} />
    {Boolean(related?.length || references?.length) && <section className="project-study-section" aria-labelledby="experience-references">
      <h2 className="record-title professional-subheading" id="experience-references">Related work and references</h2>
      <ul className="event-context-links">
        {related?.map(link => <li key={link.to}><Link className="text-link" to={link.to}>{link.label}</Link></li>)}
        {references?.map(link => <li key={link.url}>
          <a className="text-link" href={link.url} target="_blank" rel="noopener noreferrer"
            onClick={() => trackEvent("experience_outbound_click", {
              location: "experience_detail", experience_slug: role.slug, experience_title: role.title,
              company: role.company, destination: "external",
            })}>{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </li>)}
      </ul>
    </section>}
  </DetailLayout>;
}
