import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";

const skills = [
  {
    category: "Languages",

    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "AI & Machine Learning",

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
    ],
  },
  {
    category: "Web Development",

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
      "YouTube Data API",
      "Notion API",
      "OpenWeather API",
    ],
  },
  {
    category: "Data & Visualization",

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

    items: [
      "Git",
      "GitHub",
      "Docker",
      "Vitest",
      "Technical Documentation",
      "Project Case Studies",
    ],
  },
  {
    category: "Deployment & Platforms",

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

const capabilities = [
  {
    title: "Applied AI",
    use: "I combine local weather and farm profiles with language model output to generate structured guidance for a farm dashboard.",
    tools: "Next.js, OpenRouter, OpenWeather",
    slug: "agroguia-ai",
    example: "AGROGUIA.AI",
  },
  {
    title: "Full-stack applications & integrations",
    use: "I connect browser voice capture, local storage and Notion sync so spoken thoughts become tasks people can return to.",
    tools: "React, TypeScript, Web Speech API, Notion API",
    slug: "hazlo",
    example: "Hazlo",
  },
  {
    title: "Data analysis & visualization",
    use: "I turn YouTube comments and transcripts into summaries and sentiment charts that make viewer feedback easier to review.",
    tools: "Python, Flask, YouTube Data API, Recharts",
    slug: "youtube-review",
    example: "Integrated Review of YouTube Videos",
  },
  {
    title: "Backend, APIs & deployment",
    use: "I built a rule-based voter education flow with Gemini for open-ended questions, then packaged the service for Cloud Run.",
    tools: "Express, Google Gemini, Docker, Google Cloud Run",
    slug: "sistemaa-electoral",
    example: "Sistemaa Electoral",
  },
];

export default function SkillsSection() {
  return (
    <div className="wrap band expertise">
      <SectionHeading
        id="skills-title"
        title="Skills & Expertise"
        description="I build across AI, web applications, data and APIs. These projects show how I put those skills to work."
      />

      <div className="expertise-grid">
        {capabilities.map(capability => (
          <article className="capability golden-surface" key={capability.slug}>
            <h3 className="record-title">{capability.title}</h3>
            <p className="copy">{capability.use}</p>
            <p className="meta capability-stack">{capability.tools}</p>
            <Link className="text-link capability-proof" to={"/project/" + capability.slug}>
              <span>{capability.example}</span><ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>

      <details className="capability-inventory">
        <summary className="golden-surface">
          <span>
            <span className="inventory-title">View full technology &amp; skills list</span>
            <span className="meta inventory-hint">Nine categories, from languages to professional skills.</span>
          </span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="inventory-grid">
          {skills.map(group => (
            <div className="inventory-group golden-surface" key={group.category}>
              <h3>{group.category}</h3>
              <ul className="inventory-items" role="list">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
