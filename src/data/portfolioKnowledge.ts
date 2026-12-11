import { achievements, certifications, education } from "./careerRecords.js";
import { sortedChallenges } from "./challenges.js";
import { eventCatalog } from "./eventCatalog.js";
import { experienceDetails } from "./experiences.js";
import { featuredProjects } from "./featuredProjects.js";
import { projectCatalog } from "./projectCatalog.js";
import { publicProfile } from "./publicProfile.js";
import { publications } from "./publications.js";
import { skillEvidence } from "./skillEvidence.js";
import { assistantStarters } from "./assistantStarters.js";

export const suggestedChatbotQuestions = [
  ...assistantStarters,
  "Where can I contact him?",
  "What does Kaushik write about?",
  "Which project should I review first?",
  "What experience does Kaushik have?",
  "What technology events are in the portfolio?",
] as const;

export const portfolioKnowledge = {
  identity: publicProfile,
  contact: {
    email: "mailto:kaushikyellanki@gmail.com",
    github: "https://github.com/YellankiKaushik",
    linkedIn: "https://www.linkedin.com/in/yellankikaushik/",
    medium: "https://medium.com/@kaushikyellanki",
    devTo: "https://dev.to/kaushikyellanki",
  },
  projects: projectCatalog,
  featuredProjects,
  challenges: sortedChallenges,
  events: eventCatalog,
  experiences: experienceDetails,
  skills: skillEvidence,
  education,
  certifications,
  achievements,
  publications,
} as const;
export type PortfolioKnowledge = typeof portfolioKnowledge;
