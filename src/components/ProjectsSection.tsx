import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProjects } from "@/data/featuredProjects";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

export default function ProjectsSection() {
  return <div className="wrap band">
    <SectionHeading title="Selected Work" description="Explore AI and full-stack projects, from practical problems to engineering decisions and supporting evidence." />
    <div className="project-grid">
      {featuredProjects.map(project => <ProjectCard key={project.slug} project={project} />)}
    </div>
    <div className="projects-more">
      <Link className="action golden-surface" to="/projects" data-tour-target="more-work">Explore More of My Work <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  </div>;
}
