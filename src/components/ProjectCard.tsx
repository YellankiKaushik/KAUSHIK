import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projectTaxonomy, type ProjectSummary } from "@/data/projectTaxonomy";
import ProjectMedia from "@/components/ProjectMedia";
import { trackEvent } from "@/utils/analytics";

export default function ProjectCard({ project, archiveSearch }: { project: ProjectSummary; archiveSearch?: string }) {
  const archive = archiveSearch !== undefined;
  const Heading = archive ? "h2" : "h3";
  const eventDetails = {
    location: archive ? "projects_archive" : "projects_section",
    project_slug: project.slug,
    project_title: project.title,
  };
  const source = project.references?.find(reference => reference.kind === "source");
  const demo = project.references?.find(reference => reference.kind === "demo");
  const links = [source, demo].filter(reference => reference !== undefined);
  const [specialty] = project.classification.specialty;
  const [origin] = project.classification.origin;
  const [status] = project.classification.status;
  const metadata = [origin && projectTaxonomy.origin[origin], specialty && projectTaxonomy.specialty[specialty],
    archive && status !== "unspecified" && projectTaxonomy.status[status]].filter(Boolean);

  return (
    <article className="project-feature golden-surface">
      <ProjectMedia project={project} compact={archive} />
      <div className="project-body">
        {metadata.length > 0 && <p className="project-context">{metadata.join(" · ")}</p>}
        <Heading className="project-name">{project.title}</Heading>
        <p className="copy">{project.description}</p>
        {project.technologies.length > 0 && <p className="tech-line">
          {project.technologies.slice(0, 4).join(" · ")}
          {project.technologies.length > 4 && <span> · +{project.technologies.length - 4} more</span>}
        </p>}
        <div className="project-links">
          <Link className="text-link" to={"/project/" + project.slug}
            id={archive ? `archive-${project.slug}` : undefined}
            state={archive ? { fromProjectArchive: true, archiveSearch } : undefined}
            aria-label={"Read case study for " + project.title}
            onClick={() => trackEvent("project_detail_click", eventDetails)}>
            Read case study <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {links.map(({ url, kind }) => (
            <a key={kind} className="social-link" href={url} target="_blank" rel="noopener noreferrer"
              aria-label={`${project.title} ${kind === "source" ? "source" : "demo"}`}
              onClick={() => trackEvent("project_outbound_click", { ...eventDetails, destination: kind === "source" ? "github" : "live_demo" })}>
              {kind === "source" ? "Source" : "Demo"}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
