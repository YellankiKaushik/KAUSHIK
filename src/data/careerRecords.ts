export const certifications = [
  {
    title: "Alteryx Auto Insights Micro-Credential",
    issuer: "Alteryx",
    kind: "Micro-credential",
    topic: "Building measures and breakdowns, interpreting results, and sharing insights.",
    link: "https://www.credly.com/badges/4cd6ee80-176b-426c-827f-eb434696c22c/public_url",
  },
  {
    title: "Alteryx Designer Core Certification",
    issuer: "Alteryx",
    kind: "Certification",
    topic: "Cleaning, blending, and transforming data with Alteryx Designer workflows.",
    link: "https://www.credly.com/badges/de36773d-5970-4088-9964-4aded97fa808/public_url",
  },
  {
    title: "Alteryx Foundational Micro-Credential",
    issuer: "Alteryx",
    kind: "Micro-credential",
    topic: "Core Designer tools, data types, and common analytics tasks.",
    link: "https://www.credly.com/badges/20c52c2f-9b0d-44d9-8d5e-1da28e1b2bfd/public_url",
  },
  {
    title: "Full-stack application development training",
    issuer: "College-based training",
    kind: "Training",
    topic: "Full-stack application development with .NET.",
    link: "/experience/wipro-talentnext-dotnet",
  },
  {
    title: "Machine Learning Fundamentals Micro-Credential",
    issuer: "Alteryx",
    kind: "Micro-credential",
    topic: "Choosing machine learning techniques, preparing data, and evaluating models.",
    link: "https://www.credly.com/badges/9758c6ff-ab67-48e5-83bf-2589da4605b6/public_url",
  },
  {
    title: "Make Agentic AI Work for You",
    issuer: "IBM SkillsBuild",
    kind: "Badge",
    topic: "AI agents, retrieval-augmented generation, and multi-agent systems.",
    link: "https://www.credly.com/badges/fecb2723-c3f4-4e1a-813a-76f402ff80ff/public_url",
  },
  {
    title: "AWS Academy Graduate - Cloud Architecting",
    issuer: "AWS Training & Certification",
    kind: "Academy program",
    topic: "Designing cloud infrastructure and applying AWS architecture best practices.",
    link: "https://www.credly.com/badges/1e618cad-5474-4023-8cca-2c4e61d99c04/public_url",
  },
  {
    title: "AWS Academy Graduate - ML Foundations",
    issuer: "AWS Training & Certification",
    kind: "Academy program",
    topic: "Machine learning fundamentals in the AWS cloud.",
    link: "https://www.credly.com/badges/0f908261-53e5-4532-9892-0d92a0992081/public_url",
  },
  {
    title: "CCNA: Enterprise Networking, Security & Automation",
    issuer: "Cisco",
    kind: "Course",
    topic: "Enterprise networking, network security, and automation.",
    link: "https://www.credly.com/badges/15f81fc6-b7a7-40da-be09-6e4e42a1a67c/public_url",
  },
  {
    title: "CCNA: Switching, Routing & Wireless Essentials",
    issuer: "Cisco",
    kind: "Course",
    topic: "Network switching, routing, and wireless connectivity.",
    link: "https://www.credly.com/badges/e5ce3b74-89e1-47e8-bce9-68c0906571e0/public_url",
  },
  {
    title: "Machine Learning for All",
    issuer: "University of London",
    kind: "Course",
    topic: "How training data shapes machine learning models and their predictions.",
    link: "https://coursera.org/share/0e5760685e18a9a003ee4b8c8251e1a7",
  },
  {
    title: "Tata - Data Visualisation Job Simulation",
    issuer: "Forage",
    kind: "Job simulation",
    topic: "Choosing visuals and presenting data insights for a business audience.",
    link: "/experience/forage-tata-data-visualisation",
  },
  {
    title: "Deloitte Australia - Data Analytics Simulation",
    issuer: "Forage",
    kind: "Job simulation",
    topic: "Analyzing data and communicating findings in a simulated client scenario.",
    link: "/experience/forage-deloitte-data-analytics",
  },
  {
    title: "Tech Saksham program certificate",
    issuer: "Tech Saksham Program",
    kind: "Reported program certificate",
    topic: "I contributed to and tested an educational prediction prototype.",
    link: "/experience/edunet-ai-engineer",
  },
  {
    title: "AI Agents Intensive capstone badge",
    issuer: "Kaggle with Google",
    kind: "Reported event badge",
    topic: "I received an event-related badge in my Kaggle account.",
    link: "/experience/kaggle-ai-agents-intensive-2026",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Vignana Bharathi Institute of Technology (VBIT)",
    period: "2021 – 2025",
    gpa: "7.79 / 10.0 SGPA ",
    description:
      "I studied computer science, AI, machine learning and data analytics at VBIT. My academic projects gave me hands-on practice building AI systems and full-stack applications.",
    coursework: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Web Technologies",
    ],
  },
  {
    degree: "Intermediate (MPC)",
    school: "Narayana Junior College",
    period: "2019 – 2021",
    gpa: "81.4%",
    description:
      "I studied mathematics, physics and chemistry, building the analytical and problem-solving skills I later used in engineering.",
    coursework: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Dilsukhnagar Public School",
    period: "2017 – 2019",
    gpa: "95%",
    description:
      "I completed secondary school with an interest in science and technology.",
    coursework: ["Science", "Mathematics", "Computer Basics"],
  },
];

type AchievementLink = {
  label: string;
  to: `/event/${string}` | `/experience/${string}` | `/project/${string}`;
};

export type Achievement = {
  id: string;
  title: string;
  organizer: string;
  year: string;
  category: "Showcase" | "Presentation" | "Community organizing" | "Project submission" | "Open-source contribution" | "Delivery";
  description: string;
  featured?: boolean;
  related: AchievementLink;
  evidence?: { label: string; url: `https://${string}` };
};

export const achievements: readonly Achievement[] = [
  {
    id: "farmer-os-showcase",
    title: "Farmer OS featured in the Agentathon showcase",
    organizer: "Lyzr",
    year: "2026",
    category: "Showcase",
    description: "I built Farmer OS solo during the timed Agentathon. Lyzr featured the agricultural advisory prototype in its project showcase.",
    featured: true,
    related: { label: "Farmer OS case study", to: "/project/farmer-os" },
    evidence: { label: "Organizer’s showcase", url: "https://www.lyzr.ai/agentathon/" },
  },
  {
    id: "hidevs-schemeseva-presentation",
    title: "SchemeSeva presentation at the Bengaluru finale",
    organizer: "HiDevs × Mastra AI Agent Hackathon",
    year: "2026",
    category: "Presentation",
    description: "I advanced through the architecture stage, built a prototype for discovering government schemes and presented the workflow to judges in Bengaluru.",
    featured: true,
    related: { label: "HiDevs × Mastra event", to: "/event/hidevs-mastra-agent-hackathon-2026" },
  },
  {
    id: "codex-schemeseva-showcase",
    title: "SchemeSeva on the Bengaluru Codex showcase",
    organizer: "OpenAI Codex Community Hackathon",
    year: "2026",
    category: "Showcase",
    description: "I adapted SchemeSeva for a separate timed build. The Bengaluru event showcase listed the project and linked to my event repository.",
    featured: true,
    related: { label: "Bengaluru Codex event", to: "/event/codex-hackathon-bengaluru-2026" },
    evidence: { label: "Event showcase", url: "https://codex-community-hackathon-bengaluru.hello429616.chatgpt.site/" },
  },
  {
    id: "vbit-buildathon-outreach",
    title: "Student outreach for a 24-hour buildathon",
    organizer: "Google Crowdsource VBIT",
    year: "2023",
    category: "Community organizing",
    description: "I helped organize and promote the campus buildathon. My main responsibility was student outreach, and I supported workshops that introduced students to hands-on building.",
    featured: true,
    related: { label: "Campus community role", to: "/experience/crowdsource-marketing" },
  },
  {
    id: "reversepath-vibe-sprint-demo",
    title: "ReversePath showcase presentation",
    organizer: "The Product Folks and Scaler",
    year: "2026",
    category: "Presentation",
    description: "I adapted an existing ReversePath prototype during Vibe Sprint Hyderabad and was selected to explain the revised workflow in the live showcase.",
    related: { label: "Vibe Sprint event", to: "/event/vibe-sprint-hyderabad-2026" },
  },
  {
    id: "paytm-bengaluru-presentation",
    title: "Vishwas Khata pitch and prototype in Bengaluru",
    organizer: "Paytm Build for India AI Hackathon",
    year: "2026",
    category: "Presentation",
    description: "I pitched the merchant-workflow idea, built the initial prototype solo and presented it for feedback during the Bengaluru edition.",
    related: { label: "Paytm Bengaluru event", to: "/event/paytm-build-for-india-bengaluru-2026-10" },
  },
  {
    id: "paytm-hyderabad-presentation",
    title: "Vishwas Khata presentation in Hyderabad",
    organizer: "Paytm Build for India AI Hackathon",
    year: "2026",
    category: "Presentation",
    description: "I adapted the earlier merchant workflow for the Hyderabad edition and presented the revised capture and review flow at the final.",
    related: { label: "Paytm Hyderabad event", to: "/event/paytm-build-for-india-hyderabad-2026-11" },
  },
  {
    id: "buildspec-kaggle-submission",
    title: "BuildSpec Agent capstone submission",
    organizer: "Kaggle with Google",
    year: "2026",
    category: "Project submission",
    description: "I built and submitted BuildSpec Agent for the capstone. It turns an early software idea into a structured plan that a builder can review before implementation.",
    related: { label: "Kaggle capstone event", to: "/event/kaggle-vibe-coding-capstone" },
  },
  {
    id: "nasiko-upstream-proposal",
    title: "Tool schema optimization proposed upstream",
    organizer: "Nasiko Labs",
    year: "2026",
    category: "Open-source contribution",
    description: "I opened an upstream pull request for adaptive tool-context optimization during the Nasiko buildathon. The pull request closed without merging.",
    related: { label: "Nasiko ToolZip case study", to: "/project/nasiko-toolzip" },
    evidence: { label: "Pull request #228", url: "https://github.com/Nasiko-Labs/nasiko/pull/228" },
  },
  {
    id: "uptoskills-assessment-handoff",
    title: "Assessment component completed and handed over",
    organizer: "UptoSkills",
    year: "2026",
    category: "Delivery",
    description: "I implemented and tested my assigned answer-validation component, revised it through review and submitted the implementation at handover.",
    related: { label: "UptoSkills internship", to: "/experience/uptoskills-ai-research" },
  },
];
