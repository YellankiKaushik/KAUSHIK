import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getAvailableProjectDemo, projects } from "@/data/projects";
import { DetailLayout, DetailSection } from "@/components/DetailContent";
import { trackEvent } from "@/utils/analytics";
import { setPageSeo } from "@/utils/seo";
import { isProjectImageAvailable } from "@/utils/projectMedia";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const fromArchive = state?.fromProjectArchive === true;
  const project = projects.find(entry => entry.slug === slug);
  useEffect(() => {
    if (project) setPageSeo(project.title + " | Kaushik Yellanki", project.description, "/project/" + project.slug);
  }, [project]);
  if (!project) return <NotFound title="Project not found" to="/#projects" label="Selected work" />;
  const study = project.caseStudy;
  const images = [...new Set([project.image, ...(project.screenshots || [])])].filter(isProjectImageAvailable);
  return <DetailLayout back={fromArchive ? "/projects" : "/#projects"} label={fromArchive ? "Back to All Projects" : "Selected work"}
    onBack={fromArchive ? event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(-1);
    } : undefined}>
    <header className="detail-heading"><p className="eyebrow">Project case study</p><h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{project.title}</h1>
      <p className="prose-lead">{project.description}</p>
      <div className="project-links mt-3">{[[project.github,"GitHub repository","github"],[getAvailableProjectDemo(project),"Live demo","live_demo"],[project.medium,"Medium write-up","medium"]].map(([url,label,destination]) =>
        url && <a key={label} className="text-link" href={url} target="_blank" rel="noopener noreferrer"
          onClick={() => trackEvent("project_outbound_click", { location:"project_detail", project_slug:project.slug, project_title:project.title, destination })}>{label} ↗</a>)}</div>
      {project.demoUnavailable && <p className="muted mt-2">The hosted demo is currently unavailable.</p>}
    </header>
    {images.map((url,i) => <img src={url} key={url} alt={project.title + " screenshot " + (i+1)} loading="lazy" decoding="async" className="mb-6 rounded-lg" />)}
    <DetailSection title="Overview" content={project.overview} /><DetailSection title="The problem" content={project.problem} />
    <DetailSection title="Implementation" content={project.solution} /><DetailSection title="Highlights" content={project.highlights} />
    <DetailSection title="Technology" content={project.techStack.join(" · ")} />
    <DetailSection title="Results" content={project.results} /><DetailSection title="Why it matters" content={study?.whyItMatters} />
    <DetailSection title="Architecture" content={study?.architecture} /><DetailSection title="Workflow" content={study?.workflow} />
    <DetailSection title="Key features" content={study?.features} /><DetailSection title="My contribution" content={study?.myContribution} />
    <DetailSection title="Challenges" content={study?.challenges} /><DetailSection title="How I solved them" content={study?.howISolved} />
    <DetailSection title="What I learned" content={study?.learnings} /><DetailSection title="Limitations" content={study?.limitations} />
  </DetailLayout>;
}
