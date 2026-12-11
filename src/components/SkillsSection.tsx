import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BrainCircuit, Code2, Database, GitBranch, Monitor, Network, Server, Users } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { skillEvidence } from "@/data/skillEvidence";
import "./SkillsSection.css";

const icons = {
  ai: BrainCircuit,
  web: Code2,
  assessment: Server,
  data: Database,
  delivery: GitBranch,
  local: Monitor,
  community: Users,
  exposure: Network,
};

export default function SkillsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="wrap band">
      <SectionHeading id="skills-title" title="Skills & Expertise"
        description="What I’ve built, practiced in training, and explored through developer communities." />

      <LazyMotion features={domAnimation} strict>
        <div className="skills-categories">
          {skillEvidence.map(({ title, icon, kind, summary, tools, links }) => {
            const Icon = icons[icon];
            return <m.article
              className="skills-category golden-surface"
              key={title}
              initial={reducedMotion ? false : { y: 10 }}
              whileInView={reducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, ease: "easeOut" }}
            >
              <span className="skills-category-icon" aria-hidden="true"><Icon size={17} /></span>
              <div className="skills-category-content">
                <p className="meta skill-evidence-kind">{kind}</p>
                <h3 className="professional-heading">{title}</h3>
                <p className="copy skill-evidence-summary">{summary}</p>
                <ul className="skills-pills" role="list" aria-label="Competencies">
                  {tools.map(tool => <li key={tool}>{tool}</li>)}
                </ul>
                <ul className="skill-evidence-links" aria-label="Supporting work">
                  {links.map(([label, route]) => <li key={route}>
                    <Link className="text-link" to={route}>{label} <ArrowUpRight size={14} aria-hidden="true" /></Link>
                  </li>)}
                </ul>
              </div>
            </m.article>;
          })}
        </div>
      </LazyMotion>
    </div>
  );
}
