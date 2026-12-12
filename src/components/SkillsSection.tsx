import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { BrainCircuit, Cloud, Code2, Database, GitBranch, PenTool, Server, Trophy, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import "./SkillsSection.css";

const skills = [
  {
    category: "Languages",
    icon: Code2,
    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "AI & Machine Learning",
    icon: BrainCircuit,
    items: [
      "scikit-learn",
      "PyTorch",
      "Hugging Face Transformers",
      "NLTK",
      "OpenAI API",
      "Gemini API",
      "OpenRouter",
      "Model Deployment",
      "ML Inference Pipelines",
      "Agent Workflows",
      "Structured Outputs",
      "Ollama",
    ],
  },
  {
    category: "Web Development",
    icon: PenTool,
    items: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Streamlit",
    ],
  },
  {
    category: "Backend / APIs",
    icon: Server,
    items: [
      "Node.js",
      "Express",
      "Flask",
      "FastAPI",
      "MongoDB",
      "Mongoose",
      "Vercel Serverless Functions",
      "Google Apps Script",
      "JWT",
      "REST APIs",
      "WebMCP",
      "YouTube Data API",
      "Notion API",
      "OpenWeather API",
    ],
  },
  {
    category: "Data & Visualization",
    icon: Database,
    items: [
      "Tableau",
      "Recharts",
      "Streamlit",
      "Data Analysis",
      "Data Visualization",
      "Sentiment Visualization",
      "Google Trends Analysis",
    ],
  },
  {
    category: "Tools & Development Workflow",
    icon: GitBranch,
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "Technical Documentation",
      "Project Case Studies",
    ],
  },
  {
    category: "Deployment & Platforms",
    icon: Cloud,
    items: [
      "GitHub Pages",
      "Vercel",
      "Google Cloud Run",
      "Streamlit Community Cloud",
      "Render",
    ],
  },
  {
    category: "Product / Builder Skills",
    icon: Trophy,
    items: [
      "Hackathon Execution",
      "Time-Bound Building",
      "Fast Learning",
      "Proof-of-Work",
      "Product Thinking",
      "Problem Framing",
      "Technical Writing",
    ],
  },
  {
    category: "Professional Skills",
    icon: Users,
    items: [
      "Analytical Thinking",
      "Structured Problem Solving",
      "Communication",
      "Team Collaboration",
      "Community Engagement",
      "Content Coordination",
      "Data Interpretation",
    ],
  },
];

export default function SkillsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="wrap band">
      <SectionHeading id="skills-title" title="Skills & Expertise" />

      <LazyMotion features={domAnimation} strict>
        <div className="skills-categories">
          {skills.map(({ category, icon: Icon, items }) => (
            <m.article
              className="skills-category golden-surface"
              key={category}
              initial={reducedMotion ? false : { y: 10 }}
              whileInView={reducedMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, ease: "easeOut" }}
            >
              <span className="skills-category-icon" aria-hidden="true"><Icon size={17} /></span>
              <div className="skills-category-content">
                <h3 className="professional-heading">{category}</h3>
                <ul className="skills-pills" role="list">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </m.article>
          ))}
        </div>
      </LazyMotion>
    </div>
  );
}
