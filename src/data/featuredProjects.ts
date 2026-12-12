import { repository, type ProjectSummary } from "./projectTaxonomy.js";

export const featuredProjects: readonly ProjectSummary[] = [
  {
    slug: "agroguia-ai", title: "AGROGUIA.AI", featured: 1,
    media: [{
      file: "agroguia-ai/live.webp", width: 1248, height: 468,
      alt: "AGROGUIA.AI landing screen with the farm dashboard entry and navigation links",
      caption: "Public AGROGUIA.AI landing page, captured before entering the dashboard.",
    }],
    description: "A farm advisory dashboard that combines crop and soil profiles, local weather and structured AI suggestions in one workflow.",
    classification: { specialty: ["fullstack", "generative", "integration"], origin: ["hackathon"], contribution: ["original", "open"], domain: ["agriculture"], status: ["prototype"] },
    technologies: ["Next.js", "MongoDB", "OpenWeather", "OpenRouter", "TypeScript"],
    aliases: ["Agroguia"], date: { order: "2026-05-01", label: "May 2026 · repository history" },
    references: [repository("Agroguia-AI", "Source", "MIT")], related: ["kisaan-niti-ai"],
    events: [{ name: "OpenAI × Outskill AI Builders Hackathon", context: "I built the original dashboard solo for the event. The repository contains the release candidate I prepared for submission." }],
  },
  {
    slug: "youtube-review", title: "Integrated Review of YouTube Videos", featured: 2,
    description: "A video analytics dashboard that brings comment sentiment, audience feedback and transcript summaries into a single view.",
    classification: { specialty: ["analytics", "fullstack", "integration"], origin: ["academic"], contribution: ["original", "public"], domain: ["media", "knowledge"], status: ["historical"] },
    technologies: ["Flask", "YouTube Data API", "OpenAI API", "Recharts", "Python"], aliases: ["Review-YT", "YouTube Review"],
    date: { order: "2026-01-01", label: "January 2026 · earlier repository record" },
    references: [repository("Integrated-Review-YT-Videos", "Academic implementation"), repository("Review-YT", "Later source-only release")],
  },
  {
    slug: "hazlo", title: "Hazlo", featured: 3,
    description: "A local-first voice and text inbox that extracts tasks from quick notes and optionally sends reviewed snapshots to Notion.",
    classification: { specialty: ["frontend", "automation", "integration"], origin: ["personal"], contribution: ["original", "open"], domain: ["knowledge", "consumer"], status: ["unspecified"] },
    technologies: ["React", "Web Speech API", "Notion API", "Vitest", "Vercel"],
    date: { order: "2026-06-01", label: "June 2026 · repository history" }, references: [repository("Hazlo-OpenSource", "Source", "MIT"), { label: "Hosted prototype", url: "https://hazlo-opensource.vercel.app/", kind: "demo" }],
    media: [{
      file: "hazlo/manual-entry.jpg",
      alt: "Hazlo’s manual entry form with a synthetic note and local-only mode enabled",
      caption: "Hazlo Open Source in local-only mode. The typed note uses synthetic example data.",
      width: 1440,
      height: 810,
    }, {
      file: "hazlo/live.webp", width: 1248, height: 702,
      alt: "Hazlo’s initial inbox with language selection and voice and typed entry controls",
      caption: "Public Hazlo home screen in an empty browser session.",
    }],
  },
  {
    slug: "ai-crowd-intelligence", title: "AI Crowd Intelligence Assistant", featured: 4,
    description: "A simulated visitor-routing tool that ranks preset paths using travel and crowd estimates, with optional AI explanations.",
    classification: { specialty: ["fullstack", "generative"], origin: ["hackathon"], contribution: ["original", "public"], domain: ["logistics", "operations"], status: ["prototype"] },
    technologies: ["Node.js", "Express", "Gemini API", "Google Cloud Run"], unavailableDemo: true,
    date: { order: "2026-04-01", label: "April 2026 · challenge development" }, references: [repository("AI-Crowd-Intelligence-Assistant")],
    related: ["stadiumsense-ai"], events: [{ name: "PromptWars Virtual Challenge 1", context: "A solo build exploring physical event navigation using a temple-visit simulation.", url: "https://promptwars.in/promptwarsVirtual.html" }],
  },
  {
    slug: "sistemaa-electoral", title: "Sistemaa Electoral", featured: 5,
    description: "An election education chatbot that guides first-time voters through a five-stage flow and handles follow-up questions.",
    classification: { specialty: ["fullstack", "generative", "integration"], origin: ["hackathon"], contribution: ["original", "public"], domain: ["civic", "education"], status: ["prototype"] },
    technologies: ["Express", "Gemini API", "Docker", "Google Cloud Run", "Google Translate"], unavailableDemo: true,
    date: { order: "2026-04-01", label: "April–May 2026 · challenge window" }, references: [repository("Sistemaa-Electoral")],
    related: ["schemeseva"], events: [{ name: "PromptWars Virtual Challenge 2", context: "A solo civic education build focused on election-process guidance.", url: "https://promptwars.in/promptwarsVirtual.html" }],
  },
  {
    slug: "gym-membership", title: "FitZone Gym Membership Management System", featured: 6, limited: true,
    media: [{
      file: "gym-membership/live.webp", width: 1248, height: 702,
      alt: "FitZone’s public-facing membership lookup form with an empty member ID field",
      caption: "FitZone prototype lookup screen. No member ID was entered.",
    }],
    description: "A single-gym membership prototype for keeping a roster, handling renewals and checking membership expiry.",
    classification: { specialty: ["fullstack", "integration"], origin: ["personal"], contribution: ["original"], domain: ["wellness", "operations"], status: ["prototype"] },
    technologies: ["React", "TypeScript", "Google Apps Script", "Google Sheets"], aliases: ["FitZone"], related: ["fitness-os"],
  },
];
