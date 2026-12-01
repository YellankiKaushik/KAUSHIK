import { ArrowUpRight, Award } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const achievements = [
  {
    title: "Farmer OS - Top 50 at Lyzr Agentathon 2026",
    year: "2026",
    description:
      "Selected among the Top 50 teams for Farmer OS, an AI-agent-based agricultural decision-support project built around crop planning, advisory workflows, and farmer-focused automation.",
    link: "https://www.lyzr.ai/agentathon/",
  },
  {
    title: "1M1B Open-Source LLM Project Recognition",
    year: "2026",
    description:
      "Recognized for contributing to an open-source LLM project focused on turning unstructured thoughts into structured plans and practical action workflows.",
    link: "https://drive.google.com/file/d/170fFOFbElEn-t0khhUERrzq5OxOxutj_/view?usp=drive_link",
  },
  {
    title: "Topmate AI Project Documentation Guide",
    year: "2026",
    description:
      "Created an AI-assisted documentation workflow that helps developers understand a codebase and generate clear project explanation documents for portfolios, submissions, and technical storytelling.",
    link: "https://topmate.io/kaushik_yellanki/2033727",
  },
  {
    title: "Hackathon Organizer - Google Crowdsource VBIT",
    year: "2023",
    description:
      "Helped organize a student hackathon under Google Crowdsource VBIT, supporting event planning, community coordination, participant communication, and execution.",
    link: "https://www.instagram.com/p/Cxx1J4HvS7Z/?hl=en&img_index=10",
  },
  {
    title: "Medium Writing and Technical Notes",
    year: "2026",
    description:
      "Published long-form writing on ideas, projects, and technical learning, using writing as a way to explain systems, document thinking, and share project-building lessons.",
    link: "https://medium.com/@kaushikyellanki/the-abundance-of-space-theory-bbc8a5314615",
  },
];


export default function AchievementsSection() {
  return <div className="wrap band">
    <SectionHeading title="Achievements" />
    <div className="achievement-grid">
      {achievements.map(entry => <article className="record-card achievement-card golden-surface" key={entry.title}>
        <div className="achievement-meta">
          <span className="record-icon" aria-hidden="true"><Award size={21} /></span>
          <time className="meta" dateTime={entry.year}>{entry.year}</time>
        </div>
        <h3 className="record-title">{entry.title}</h3>
        <p className="copy">{entry.description}</p>
        <a href={entry.link} target="_blank" rel="noopener noreferrer" className="text-link"
          aria-label={"View related work for " + entry.title}>View Related Work <ArrowUpRight size={16} aria-hidden="true" /></a>
      </article>)}
    </div>
  </div>;
}
