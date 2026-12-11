export type SkillEvidenceRoute = `/project/${string}` | `/experience/${string}` | `/event/${string}`;

type SkillEvidence = {
  icon: "ai" | "web" | "assessment" | "data" | "delivery" | "local" | "community" | "exposure";
  title: string;
  kind: "Implemented" | "Professional use" | "Training and simulation" | "Experimentation" | "Community practice" | "Event exposure";
  summary: string;
  tools: readonly string[];
  links: readonly (readonly [label: string, route: SkillEvidenceRoute])[];
};

export const skillEvidence = [
  {
    icon: "ai",
    title: "AI systems and orchestration",
    kind: "Implemented",
    summary: "I built planning and decision-support flows with structured model output, clarification steps and deterministic rules.",
    tools: ["Gemini API","Structured outputs","Agent workflows"],
    links: [
      ["BuildSpec Agent","/project/buildspec-agent"],
      ["SchemeSeva","/project/schemeseva"],
    ],
  },
  {
    icon: "web",
    title: "Application engineering",
    kind: "Implemented",
    summary: "I build interfaces and APIs for workflows that need clear inputs, reviewable outputs and human approval.",
    tools: ["React","TypeScript","Vite","Express","WebMCP"],
    links: [
      ["KAUSHIK Portfolio","/project/kaushik-portfolio"],
      ["LoadGuard 3D","/project/loadguard-3d"],
    ],
  },
  {
    icon: "assessment",
    title: "Interview assessment",
    kind: "Professional use",
    summary: "At UptoSkills I implemented answer validation and detection, exercised test cases and submitted my assigned component.",
    tools: ["Backend evaluation","Answer validation","Implementation testing"],
    links: [
      ["UptoSkills internship","/experience/uptoskills-ai-research"],
    ],
  },
  {
    icon: "data",
    title: "Machine learning and analytics",
    kind: "Training and simulation",
    summary: "I connected saved estimators to an educational interface and practiced framing and communicating analytics findings.",
    tools: ["Python","scikit-learn","Streamlit","Data visualization"],
    links: [
      ["Tech Saksham","/experience/edunet-ai-engineer"],
      ["Tata iQ simulation","/experience/forage-tata-data-visualisation"],
      ["Deloitte Australia simulation","/experience/forage-deloitte-data-analytics"],
    ],
  },
  {
    icon: "delivery",
    title: "Software delivery and verification",
    kind: "Implemented",
    summary: "I built repeatable release workflows with selective staging, static checks, automated tests and production verification.",
    tools: ["Git","GitHub Actions","Vercel","Playwright"],
    links: [
      ["Granular Git Commit Push","/project/granular-git-commit-push"],
      ["KAUSHIK Portfolio","/project/kaushik-portfolio"],
    ],
  },
  {
    icon: "local",
    title: "Local AI and browser tooling",
    kind: "Experimentation",
    summary: "I explored running models near the browser workflow and used loopback streaming in a Chrome side panel.",
    tools: ["Ollama","Chrome MV3","IndexedDB","Local inference"],
    links: [
      ["Local AI Side Panel","/project/local-ai-side-panel"],
      ["Gemma 4 Local Project","/project/gemma-4-local-project"],
    ],
  },
  {
    icon: "community",
    title: "Outreach and technical communication",
    kind: "Community practice",
    summary: "I coordinated outreach for student activities and helped promote a campus buildathon.",
    tools: ["Campaign planning","Student outreach","Event communication"],
    links: [
      ["Google Crowdsource VBIT","/experience/crowdsource-marketing"],
      ["Aashay VBIT","/experience/aashay-social-media"],
    ],
  },
  {
    icon: "exposure",
    title: "Database and agent security topics",
    kind: "Event exposure",
    summary: "I explored PostgreSQL application storage and vector search at PgHyd, and agent permissions and oversight at CCCL.",
    tools: ["PostgreSQL","pgvector","AI agent governance"],
    links: [
      ["PgHyd meetup","/event/pghyd-meetup-13"],
      ["CCCL BLR6","/event/cccl-blr6-securing-ai-agents"],
    ],
  },
] as const satisfies readonly SkillEvidence[];
