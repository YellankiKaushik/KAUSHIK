type ExperienceSummary = {
  slug: string;
  title: string;
  company: string;
  period: string;
  description: string;
  skills: readonly string[];
  engagement: string;
  detailRoute?: string;
  linktype?: "challenge" | "github" | "instagram";
  projectLink?: string;
};

const featuredExperiences = [
  {
    slug: "challenge-participation",
    title: "Challenge & Participation Experience",
    company: "Hackathons, buildathons and technical competitions",
    period: "Ongoing",
    engagement: "Competitive building",
    description: "I use time-bound challenges to explore practical engineering problems and turn ideas into prototypes I can test, explain and improve.",
    skills: ["Prototyping", "Time-bound building", "Technical documentation"],
    detailRoute: "/experience/challenge-participation",
    linktype: "challenge",
  },
  {
    slug: "uptoskills-ai-research",
    title: "AI Research Intern",
    company: "UptoSkills",
    period: "February–May 2026",
    engagement: "Internship",
    description: "I implemented and tested answer validation and detection for an AI-assisted interview assessment system, then submitted my assigned code.",
    skills: ["Answer validation", "Backend evaluation", "Test cases"],
  },
  {
    slug: "edunet-ai-engineer",
    title: "AI Engineer",
    company: "Tech Saksham Program (Edunet Foundation)",
    period: "February–March 2025",
    engagement: "Technical training and project",
    description: "I worked from provided code and guidance to implement and test parts of an educational health-prediction prototype.",
    skills: ["Implementation testing", "Machine learning", "Streamlit"],
  },
  {
    slug: "crowdsource-marketing",
    title: "Marketing Associate",
    company: "Google Crowdsource VBIT",
    period: "2023–2024",
    engagement: "Student technology community",
    description: "I helped promote a 24-hour college buildathon, supported workshops and encouraged students to explore hands-on opportunities in AI and technology.",
    skills: ["Student outreach", "Event promotion", "Event coordination"],
    linktype: "instagram",
    projectLink: "https://www.instagram.com/p/CstD5DVRwvl/?hl=en&img_index=1",
  },
  {
    slug: "aashay-social-media",
    title: "Social Media & Promotions Associate",
    company: "Aashay VBIT",
    period: "2023–2024",
    engagement: "Student movie club",
    description: "I supported social media, content coordination and event promotion for my college movie club.",
    skills: ["Social media", "Content coordination", "Promotion"],
    linktype: "instagram",
    projectLink: "https://www.instagram.com/p/CxVLnPTRs0a/?hl=en&img_index=4",
  },
] as const satisfies readonly ExperienceSummary[];

export const learningExperiences = [
  {
    slug: "kaggle-ai-agents-intensive-2026",
    title: "AI Agents Intensive and BuildSpec Agent capstone",
    company: "Kaggle with Google",
    period: "June–July 2026",
    engagement: "Technical learning and capstone",
    description: "I participated in the intensive, submitted BuildSpec Agent as my final capstone entry and received an event-related badge in my Kaggle account.",
    skills: ["AI-assisted specifications", "Structured generation", "Markdown export"],
  },
  {
    slug: "wipro-talentnext-dotnet",
    title: "Full-stack application development training",
    company: "College-based training",
    period: "Approximately two months",
    engagement: "Technical training",
    description: "I practiced full-stack application development, tested implementations and took assessments about every 15 days.",
    skills: ["Application development", "Implementation", "Testing"],
  },
  {
    slug: "forage-tata-data-visualisation",
    title: "Data Visualisation",
    company: "Tata iQ via Forage",
    period: "",
    engagement: "Job simulation",
    description: "My data analytics simulation work included this Forage program, which frames visual analysis around a simulated retail business case.",
    skills: ["Business questions", "Data visualisation", "Communicating insights"],
  },
  {
    slug: "forage-deloitte-data-analytics",
    title: "Data Analytics",
    company: "Deloitte Australia via Forage",
    period: "",
    engagement: "Job simulation",
    description: "My data analytics simulation work included this Forage program, which introduces operational data analysis and forensic reasoning through example tasks.",
    skills: ["Operational data", "Data analysis", "Forensic reasoning"],
  },
] as const satisfies readonly ExperienceSummary[];

export type ExperienceSlug =
  | Exclude<(typeof featuredExperiences)[number]["slug"], "challenge-participation">
  | (typeof learningExperiences)[number]["slug"];

export const experiences: readonly ExperienceSummary[] = featuredExperiences;

export const experienceDetails = [
  ...featuredExperiences.filter(entry => entry.slug !== "challenge-participation"),
  ...learningExperiences,
];
