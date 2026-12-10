import { ArrowUpRight, Award } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const achievements = [
  {
    title: "Farmer OS at the Lyzr Agentathon showcase",
    year: "2026",
    description:
      "I worked solo on Farmer OS, an agricultural advisory prototype for crop planning and farm decisions. The organizer’s showcase featured the project.",
    link: "https://www.lyzr.ai/agentathon/",
  },
  {
    title: "1M1B Open-Source LLM Project Recognition",
    year: "2026",
    description:
      "I received recognition for contributing to an open-source LLM project that turns unstructured thoughts into plans and practical actions.",
  },
  {
    title: "Topmate AI Project Documentation Guide",
    year: "2026",
    description:
      "I created a guide for using AI to understand a codebase and prepare project documentation for portfolios and submissions.",
    link: "https://topmate.io/kaushik_yellanki/2033727",
  },
  {
    title: "Hackathon Organizer - Google Crowdsource VBIT",
    year: "2023",
    description:
      "I helped promote and organize a 24-hour college buildathon through Google Crowdsource VBIT, with a focus on student outreach and workshop support.",
    link: "https://www.instagram.com/p/Cxx1J4HvS7Z/?hl=en&img_index=10",
  },
  {
    title: "Medium Writing and Technical Notes",
    year: "2026",
    description:
      "I publish long-form notes on ideas, engineering projects and what I learn while building software.",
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
        {entry.link && <a href={entry.link} target="_blank" rel="noopener noreferrer" className="text-link"
          aria-label={"View related work for " + entry.title}>View Related Work <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </article>)}
    </div>
  </div>;
}
