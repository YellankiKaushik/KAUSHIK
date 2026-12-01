import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { selectedProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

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

export default function ProjectsSection() {
  return <div className="wrap band">
    <SectionHeading title="Selected Work" description="Projects in AI and full-stack development" />
    <div className="project-grid">
      {selectedProjects.map(project => <ProjectCard key={project.slug} project={project} summary={showcase[project.slug]?.summary} technologies={showcase[project.slug]?.stack} />)}
    </div>
    <div className="projects-more">
      <Link className="action golden-surface" to="/projects">Explore More of My Work <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  </div>;
}
