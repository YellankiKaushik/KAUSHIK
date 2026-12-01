import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { experiences } from "@/data/experiences";
import { DetailLayout, DetailSection } from "@/components/DetailContent";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";
import NotFound from "./NotFound";

export default function ExperienceDetail() {
  const { slug } = useParams();
  const role = experiences.find(entry => entry.slug === slug) as (typeof experiences[number] & { impact?: string[]; screenshots?: string[] }) | undefined;
  useEffect(() => {
    if (role) setPageSeo(role.title + " | Kaushik Yellanki", role.description, "/experience/" + role.slug);
  }, [role]);
  if (!role) return <NotFound title="Experience not found" to="/#experience" label="Experience" />;
  return <DetailLayout back="/#experience" label="Experience">
    <header className="detail-heading"><p className="eyebrow">{role.company}</p>
      <h1 className="page-title professional-heading">{role.title}</h1><p className="meta mb-4">{role.period}</p><p className="prose-lead">{role.description}</p>
      {role.projectLink && <a className="text-link mt-3" href={role.projectLink} target="_blank" rel="noopener noreferrer"
        onClick={() => trackEvent("experience_outbound_click", { location:"experience_detail", experience_slug:role.slug, experience_title:role.title, company:role.company, destination:role.linktype || "external" })}>View work ↗</a>}
    </header>
    <DetailSection title="Overview" content={role.overview} /><DetailSection title="Impact" content={role.impact} />
    <DetailSection title="Responsibilities" content={role.responsibilities} /><DetailSection title="Skills" content={role.skills.join(" · ")} />
    <DetailSection title="Results" content={role.results} />
    {role.screenshots?.map((src,i) => <img key={src} src={src} alt={role.title + " supporting evidence " + (i+1)} loading="lazy" />)}
  </DetailLayout>;
}
