import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects, type PortfolioProject } from "@/data/projects";
import ProjectMedia from "@/components/ProjectMedia";
import SectionHeading from "@/components/SectionHeading";
import { trackEvent } from "@/utils/analytics";

const visibleProjects = projects.filter(p => p.visible !== false).sort((a,b) => (a.order ?? 0) - (b.order ?? 0));

const showcase: Record<string, { summary?: string; stack: string[] }> = {
  "agroguia-ai": {
    "summary": "A farm dashboard that combines crop and soil profiles with local weather to guide decisions about planting, pests and risk.",
    "stack": [
      "Next.js",
      "MongoDB",
      "OpenWeather",
      "OpenRouter"
    ]
  },
  "youtube-review": {
    "summary": "A dashboard for reading audience feedback across a video’s comments and transcript, with sentiment breakdowns and AI-generated summaries.",
    "stack": [
      "Flask",
      "YouTube Data API",
      "OpenAI API",
      "Recharts"
    ]
  },
  "hazlo": {
    "stack": [
      "React",
      "Web Speech API",
      "Notion API",
      "Vitest"
    ]
  },
  "ai-crowd-intelligence": {
    "stack": [
      "Node.js",
      "Express",
      "Gemini API",
      "Google Cloud Run"
    ]
  },
  "sistemaa-electoral": {
    "stack": [
      "Express",
      "Google Gemini",
      "Docker",
      "Google Cloud Run"
    ]
  },
  "gym-membership": {
    "stack": [
      "React",
      "TypeScript",
      "Google Apps Script",
      "Google Sheets"
    ]
  }
};

function technologyLine(project: PortfolioProject) {
  const selection = showcase[project.slug]?.stack ?? project.techStack.slice(0, 4);
  return selection.filter(technology => project.techStack.includes(technology)).join(" · ");
}

function ProjectLinks({ project }: { project: PortfolioProject }) {
  return <div className="project-links">
    <Link className="text-link" to={"/project/" + project.slug} aria-label={"Read case study for " + project.title}
      onClick={() => trackEvent("project_detail_click", { location: "projects_section", project_slug: project.slug, project_title: project.title })}>
      Read case study <ArrowRight size={16} /></Link>
    {[[project.github,"Source","github"],[project.live,"Live demo","live_demo"]].map(([url,label,destination]) => url &&
      <a key={label} className="social-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={project.title + " " + label}
        onClick={() => trackEvent("project_outbound_click", { location: "projects_section", project_slug: project.slug, project_title: project.title, destination })}>{label}<ArrowUpRight size={14}/></a>)}
  </div>;
}

export default function ProjectsSection() {
  return <div className="band work-section"><div className="wrap">
    <SectionHeading title="Selected Work" description="Projects in AI and full-stack development" />
    <div className="project-grid">{visibleProjects.map(project =>
      <article className="project-feature golden-surface" key={project.slug}>
        <ProjectMedia project={project} />
        <div className="project-body">
          <h3 className="project-name">{project.title}</h3>
          <p className="copy">{showcase[project.slug]?.summary ?? project.description}</p>
          <p className="tech-line">{technologyLine(project)}</p>
          <ProjectLinks project={project} />
        </div>
      </article>)}</div>
  </div></div>;
}
