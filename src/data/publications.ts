export const publicationCategories = {
  engineering: "Engineering writing",
  reflection: "Reflections",
  community: "Technology and community experiences",
} as const;

type Publication = {
  id: string;
  title: string;
  venue: string;
  category: keyof typeof publicationCategories;
  href: string;
  summary?: string;
  related?: string;
  date?: { iso: string; label: string };
};

export const publications: readonly Publication[] = [
  {
    "id": "hemolytics",
    "title": "From Messy Donor Data to Smart Coordination — Hemolytics",
    "venue": "Medium",
    "category": "engineering",
    "summary": "How I turned donor records into a review and outreach workflow in Hemolytics.",
    "date": { "iso": "2026-06-24", "label": "June 24, 2026" },
    "href": "https://medium.com/@kaushikyellanki/from-messy-donor-data-to-smart-coordination-built-hemolytics-on-aws-955285c402a8",
    "related": "/project/hemolytics"
  },
  {
    "id": "documentation-guide",
    "title": "AI Project Documentation Guide",
    "venue": "Topmate",
    "category": "engineering",
    "summary": "My workflow for understanding a codebase and writing project documentation.",
    "href": "https://topmate.io/kaushik_yellanki/2033727"
  },
  {
    "id": "abundance-of-space",
    "title": "The Abundance of Space Theory",
    "venue": "Medium",
    "category": "reflection",
    "summary": "My reflection on how letting go can make time and attention available for new experiences.",
    "date": { "iso": "2026-03-11", "label": "March 11, 2026" },
    "href": "https://medium.com/@kaushikyellanki/the-abundance-of-space-theory-bbc8a5314615"
  },
  {
    "id": "codex-meetup-hyderabad-2026",
    "title": "Codex Community Meetup in Hyderabad",
    "venue": "LinkedIn",
    "category": "community",
    "summary": "My account of AI-assisted development demonstrations and community discussions.",
    "href": "https://www.linkedin.com/posts/yellankikaushik_codex-openai-aiengineering-ugcPost-7471980631518838784-bvya/",
    "related": "/event/codex-meetup-hyderabad-2026"
  },
  {
    "id": "cursor-india-roadshow-hyderabad-2026",
    "title": "Cursor India Roadshow in Hyderabad",
    "venue": "LinkedIn",
    "category": "community",
    "summary": "My recap of AI-assisted software engineering workflows.",
    "href": "https://www.linkedin.com/posts/yellankikaushik_cursor-cursorai-softwareengineering-ugcPost-7490046249358819328-2ZXu/",
    "related": "/event/cursor-india-roadshow-hyderabad-2026"
  },
  {
    "id": "cccl-blr6-securing-ai-agents",
    "title": "CCCL BLR6 — Securing AI Agents",
    "venue": "LinkedIn",
    "category": "community",
    "summary": "My notes from the Bengaluru discussion on production-agent security and oversight.",
    "href": "https://www.linkedin.com/posts/yellankikaushik_cccl-claudecode-aiagents-ugcPost-7484166262021840898-uuQb/",
    "related": "/event/cccl-blr6-securing-ai-agents"
  },
  {
    "id": "iith-esummit-2026",
    "title": "IIT Hyderabad E-Summit",
    "venue": "LinkedIn",
    "category": "community",
    "summary": "My reflection on startup presentations and entrepreneurship.",
    "href": "https://www.linkedin.com/posts/yellankikaushik_esummit2026-iithyderabad-startups-ugcPost-7441788694417805312-YASF/",
    "related": "/event/iith-esummit-2026"
  },
  {
    "id": "lyzr-agentathon-2026",
    "title": "Building Farmer OS at the Lyzr Agentathon",
    "venue": "LinkedIn",
    "category": "community",
    "summary": "My account of building an agricultural advisory prototype.",
    "href": "https://www.linkedin.com/posts/yellankikaushik_agenticai-agritech-lyzragentathon-activity-7454718037196414977-kyDk",
    "related": "/event/lyzr-agentathon-2026"
  },
  {
    "id": "codex-hackathon-bengaluru-2026",
    "title": "OpenAI Codex Community Hackathon in Bengaluru",
    "venue": "LinkedIn",
    "category": "community",
    "summary": "My recap of the Bengaluru build and developer-community experience.",
    "href": "https://www.linkedin.com/posts/yellankikaushik_openai-codex-hackathon-ugcPost-7495411864303149057-50Q_/",
    "related": "/event/codex-hackathon-bengaluru-2026"
  }
];
