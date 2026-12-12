export const projectTaxonomy = {
  specialty: {
    ai: "Applied AI", generative: "Generative AI", agents: "Agentic systems", local: "Local AI",
    fullstack: "Full-stack", frontend: "Frontend", backend: "Backend", data: "Data engineering",
    analytics: "Data science & analytics", tooling: "Developer tools", automation: "Workflow automation",
    integration: "API & integration", cloud: "Cloud infrastructure", security: "Security & reliability",
    extension: "Browser extensions", desktop: "Desktop applications", architecture: "System architecture",
  },
  origin: {
    personal: "Personal", hackathon: "Hackathon & buildathon", competition: "Technical competition",
    academic: "Academic", professional: "Professional context", training: "Training & capstone",
    experiment: "Research & experiment", event: "Event-associated build",
  },
  contribution: {
    original: "Original project", open: "Open-source project", upstream: "Upstream contribution",
    adapted: "Adapted implementation", public: "Public source", collaborative: "Collaborative project",
  },
  domain: {
    agriculture: "Agriculture", healthcare: "Healthcare", finance: "Finance & FinTech", education: "Education",
    civic: "Civic technology", logistics: "Logistics & supply chain", developer: "Developer productivity",
    operations: "Business operations", consumer: "Consumer applications", wellness: "Fitness & wellness",
    communication: "Communication & collaboration", knowledge: "Knowledge management", media: "Media & content",
  },
  status: {
    active: "Active", completed: "Completed release", prototype: "Prototype", experimental: "Experimental",
    archived: "Archived", retired: "Retired", historical: "Historical", unspecified: "Status unspecified",
  },
} as const;

type Taxonomy = typeof projectTaxonomy;
export type ProjectDimensions = { [K in keyof Taxonomy]: readonly (keyof Taxonomy[K])[] };

export type ProjectReference = {
  label: string;
  url: string;
  kind: "source" | "demo" | "reference";
  license?: string;
};

export type ProjectScreenshot = {
  file: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  eventSlug?: string;
};

export type ProjectSummary = {
  slug: string;
  title: string;
  description: string;
  classification: ProjectDimensions;
  technologies: readonly string[];
  aliases?: readonly string[];
  date?: { order: string; label: string };
  featured?: number;
  limited?: true;
  unavailableDemo?: true;
  references?: readonly ProjectReference[];
  related?: readonly string[];
  events?: readonly { name: string; context: string; url?: string }[];
  media?: readonly ProjectScreenshot[];
};

export const projectId = (slug: string) => `project:${slug}`;

export const repository = (repo: string, label = "Source", license?: string): ProjectReference => ({
  label, url: `https://github.com/YellankiKaushik/${repo}`, kind: "source", license,
});
