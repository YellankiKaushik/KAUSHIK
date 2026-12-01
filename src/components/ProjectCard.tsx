import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getAvailableProjectDemo, type PortfolioProject } from "@/data/projects";
import ProjectMedia from "@/components/ProjectMedia";
import { trackEvent } from "@/utils/analytics";

type ProjectCardProps = {
  project: PortfolioProject;
  summary?: string;
  technologies?: string[];
  archive?: boolean;
};

export default function ProjectCard({ project, summary = project.description, technologies = project.techStack.slice(0, 4), archive = false }: ProjectCardProps) {
  const Heading = archive ? "h2" : "h3";
  const eventDetails = {
    location: archive ? "projects_archive" : "projects_section",
    project_slug: project.slug,
    project_title: project.title,
  };
  const links = [
    { url: project.github, label: "Source", destination: "github" },
    { url: getAvailableProjectDemo(project), label: "Live demo", destination: "live_demo" },
    ...(archive ? [{ url: project.medium, label: "Write-up", destination: "medium" }] : []),
  ];

  return (
    <article className="project-feature golden-surface">
      <ProjectMedia project={project} textFallback={archive} />
      <div className="project-body">
        <Heading className="project-name">{project.title}</Heading>
        <p className="copy">{summary}</p>
        <p className="tech-line">{technologies.filter(technology => project.techStack.includes(technology)).join(" · ")}</p>
        <div className="project-links">
          <Link className="text-link" to={"/project/" + project.slug}
            id={archive ? `archive-${project.slug}` : undefined}
            state={archive ? { fromProjectArchive: true } : undefined}
            aria-label={"Read case study for " + project.title}
            onClick={() => trackEvent("project_detail_click", eventDetails)}>
            Read case study <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {links.map(({ url, label, destination }) => url && (
            <a key={destination} className="social-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={project.title + " " + label}
              onClick={() => trackEvent("project_outbound_click", { ...eventDetails, destination })}>
              {label}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
