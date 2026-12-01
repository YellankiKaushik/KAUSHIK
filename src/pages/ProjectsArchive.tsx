import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectCard from "@/components/ProjectCard";
import { archiveProjects } from "@/data/projects";
import { setPageSeo } from "@/utils/seo";

const summary = "Explore my work across AI prototypes, full-stack applications, and tools for everyday workflows.";

export default function ProjectsArchive() {
  useEffect(() => {
    setPageSeo("All Projects | Kaushik Yellanki", summary, "/projects");
  }, []);

  return (
    <div className="wrap project-archive">
      <Link className="text-link" to="/#projects"><ArrowLeft size={17} aria-hidden="true" />Back to Portfolio</Link>
      <header className="archive-heading">
        <h1 className="professional-heading page-title" tabIndex={-1} data-route-heading>All Projects</h1>
        <p className="copy">{summary}</p>
      </header>
      <div className="project-grid archive-grid">
        {archiveProjects.map(project => <ProjectCard key={project.slug} project={project} archive />)}
      </div>
    </div>
  );
}
