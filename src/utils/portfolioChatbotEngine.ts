import { portfolioKnowledge } from "../data/portfolioKnowledge.js";
import { getChallengeProofLink } from "../data/challenges.js";

import newsletters from "../data/newsletters.json" with { type: "json" };
import challengeNarratives from "../data/challengeNarratives.json" with { type: "json" };
import { projectTaxonomy } from "../data/projectTaxonomy.js";
import { assistantEntities, findApprovedEvidence, findAssistantEntity, type AssistantEntity, type PortfolioEvidence } from "../data/assistantEvidence.js";
import { asksAboutMaturity, normalizeRetrievalText, portfolioExamples, projectMaturity, technologyProjects, publishedTopicAnswer, resolveQuestionEntities, searchPublishedEvidence, selectDetail, siteEvidence, isOverviewQuestion, isBroadComparison } from "./portfolioKnowledgeRetrieval.js";

export type ChatbotAnswer = {
  content: string;
  contextId?: string;
  priorContextId?: string;
  evidenceIds?: readonly string[];
  category:
    | "identity"
    | "projects"
    | "project_detail"
    | "skills"
    | "experience"
    | "challenges"
    | "education"
    | "certifications"
    | "achievements"
    | "events"
    | "writing"
    | "contact"
    | "refusal"
    | "fallback";
};
export type ChatCitation = { route: string; label: string };
export function answerCitations(answer: ChatbotAnswer): ChatCitation[] {
  const links = new Map<string, ChatCitation>();
  for (const id of answer.evidenceIds ?? []) {
    const record = findApprovedEvidence(id);
    if (record && !links.has(record.publicRoute)) {
      links.set(record.publicRoute, { route: record.publicRoute, label: record.knowledgeCategory ?? "Public portfolio record" });
    }
  }
  const categoryRoutes: Partial<Record<ChatbotAnswer["category"], string>> = {
    identity: "/#home", contact: "/#contact", skills: "/#skills", education: "/#education", certifications: "/#certifications",
    achievements: "/#achievements", writing: "/writing", events: "/events", experience: "/experience", projects: "/projects",
    challenges: "/experience/challenge-participation",
  };
  const route = categoryRoutes[answer.category];
  if (route && !links.size && (answer.category !== "writing" || !answer.content.includes("/newsletter"))) {
    links.set(route, { route, label: "Portfolio source" });
  }
  return [...links.values()].slice(0, 8);
}

const refusalResponse =
  "I can answer questions about Kaushik's portfolio, projects, skills, experience, challenge participation, events, writing, and contact links. That information is not listed in the portfolio, so I do not want to guess.";

const fallbackResponse =
  'I can help with Kaushik\'s public portfolio, including projects, skills, experience, education, writing, and contact links. I did not find supporting evidence for that question.';

const normalizeQuestion = (question: string) =>
  question
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[''']/g, "'")
    .replace(/[^a-z0-9.+#\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const hasAny = (question: string, keywords: string[]) =>
  keywords.some((keyword) => question.includes(keyword));

const joinList = (items: readonly string[]) => items.join(", ");

const getProjectBySlug = (slug: string) =>
  portfolioKnowledge.projects.find((project) => project.slug === slug);

const getChallengeBySlug = (slug: string) =>
  portfolioKnowledge.challenges.find((challenge) => challenge.slug === slug);

const answerProjectDetail = (
  project: NonNullable<ReturnType<typeof getProjectBySlug>>
): ChatbotAnswer => {
  const references = (project.references ?? []).map(reference => reference.label + ": " + reference.url);
  const links = project.unavailableDemo ? ["The hosted demo is currently unavailable.", ...references] : references;
  return {
    category: "project_detail",
    contextId: "project:" + project.slug,
    content: project.title + ": " + project.description +
      (project.technologies.length ? " Technologies: " + joinList(project.technologies) + "." : "") +
      " Read /project/" + project.slug + "." +
      (project.slug === "signal-daily" ? " Newsletter archive: /newsletter." : "") +
      (links.length ? " " + links.join(" ") : ""),
  };
};

const answerProjects = (question: string): ChatbotAnswer => {
  const visibleProjects = portfolioKnowledge.featuredProjects;

  if (/\b(?:all projects|every project|complete list of projects|full list of projects)\b/.test(question)) return {
    category: "projects",
    content: [`${portfolioKnowledge.projects.length} published projects. Browse /projects.`,
      ...portfolioKnowledge.projects.map(item => `${item.title} — /project/${item.slug}`)].join("\n"),
  };

  const isAiFocused = hasAny(question, ["strongest", "ai project", "ai roles"]);
  const isFullStackFocused = hasAny(question, ["full stack", "full-stack"]);
  const wantsFirstReview = hasAny(question, ["review first", "look at first"]);

  if (wantsFirstReview) {
    return {
      category: "projects",
      content:
        "A strong recruiter review path is AGROGUIA.AI first for full-stack AI product architecture, Integrated Review of YouTube Videos for AI/NLP dashboard work, Hazlo for voice-first productivity and Notion sync, then Challenge & Participation Experience for time-bound builder proof.",
    };
  }

  if (isAiFocused) {
    return {
      category: "projects",
      content:
        "Based on the portfolio, Kaushik shows AI/software proof through AGROGUIA.AI, Integrated Review of YouTube Videos, Hazlo, AI Crowd Intelligence Assistant, and Sistemaa Electoral. This is portfolio evidence, not an employment guarantee.",
    };
  }

  if (isFullStackFocused) {
    return {
      category: "projects",
      content:
        "For full-stack relevance, the portfolio highlights AGROGUIA.AI, Integrated Review of YouTube Videos, Hazlo, Sistemaa Electoral, and FitZone Gym Membership Management System. These show React/Next.js/Vite frontends, backend or serverless flows, APIs, dashboards, and deployment work.",
    };
  }

  return {
    category: "projects",
    content: "Featured projects: " + visibleProjects.map(project => project.title).join("; ") +
      ". Explore all " + portfolioKnowledge.projects.length + " public case studies at /projects.",
  };
};

const formatChallengeProofLinks = (
  challenge: NonNullable<ReturnType<typeof getChallengeBySlug>>
) => {
  const demo = getChallengeProofLink(challenge, "liveUrl");
  const links = [
    challenge.githubUrl ? `GitHub: ${challenge.githubUrl}` : "",
    demo ? `Live demo: ${demo}` : "",
    challenge.mediumUrl ? `Medium: ${challenge.mediumUrl}` : "",
    challenge.devtoUrl ? `Dev.to: ${challenge.devtoUrl}` : "",
    challenge.certificateUrl ? `Certificate: ${challenge.certificateUrl}` : "",
    challenge.participationUrl
      ? `Participation proof: ${challenge.participationUrl}`
      : "",
    challenge.linkedinPostUrl
      ? `LinkedIn post: ${challenge.linkedinPostUrl}`
      : "",
    challenge.socialPostUrl ? `Social post: ${challenge.socialPostUrl}` : "",
    challenge.projectUrl ? `Related project route: ${challenge.projectUrl}` : "",
  ].filter(Boolean);

  return links.length > 0
    ? links.join(" ")
    : "No verified proof links are currently listed for this challenge entry.";
};

const answerChallenges = (question: string): ChatbotAnswer => {
  const verified = portfolioKnowledge.challenges.filter(
    (challenge) => challenge.dataStatus === "verified"
  );
  const needsDetails = portfolioKnowledge.challenges.filter(
    (challenge) => challenge.dataStatus === "needs-details"
  );

  if (hasAny(question, ["deadline", "deadlines", "time bound", "time-bound"])) {
    return {
      category: "challenges",
      content:
        "Yes, the portfolio presents Kaushik as a time-bound builder through challenge participation and hackathon-style projects. Verified examples include Farmer OS at Lyzr Agentathon 2026, AI Crowd Intelligence Assistant, and VaaniPlan. The strongest review route is /experience/challenge-participation.",
    };
  }

  if (hasAny(question, ["proof", "links", "github", "live demo", "certificate"])) {
    return {
      category: "challenges",
      content: `Challenge proof is organized on /experience/challenge-participation and individual challenge pages. Verified entries with available proof are: ${verified
        .map((challenge) => `${challenge.title} (${formatChallengeProofLinks(challenge)})`)
        .join("; ")}. Missing proof links are intentionally not rendered.`,
    };
  }

  return {
    category: "challenges",
    content: `Kaushik's challenge participation system shows time-bound AI/software building, fast learning, documentation, and proof-of-work. Verified entries: ${verified
      .map((challenge) => challenge.title)
      .join("; ")}. Other entries with limited evidence: ${needsDetails
      .map((challenge) => challenge.title)
      .join("; ")}. Overview route: /experience/challenge-participation.`,
  };
};

const answerIdentity = (): ChatbotAnswer => {
  const profile = findApprovedEvidence("collection:site:professional-profile:summary");
  return {
    category: "identity",
    content: profile ? "Kaushik Yellanki — public profile\n\n" + profile.approvedExcerpt +
      "\n\nExplore /experience and /projects." : "Kaushik Yellanki is an " + portfolioKnowledge.identity.title + ".",
    evidenceIds: profile ? [profile.id] : undefined,
  };
};

const answerSkills = (): ChatbotAnswer => ({
  category: "skills",
  content: portfolioKnowledge.skills.map(item =>
    item.kind + " — " + item.title + " (" + joinList(item.tools) + ")"
  ).join("; ") + ". See /#skills for the work supporting each skill group.",
});

const answerExperience = (
  entry?: (typeof portfolioKnowledge.experiences)[number]
): ChatbotAnswer => ({
  category: "experience",
  ...(entry ? { contextId: "experience:" + entry.slug } : {}),
  content: entry
    ? [entry.company, entry.title, entry.engagement, entry.period, entry.description, "/experience/" + entry.slug].filter(Boolean).join(" · ")
    : "Explore all " + portfolioKnowledge.experiences.length + " role and learning records at /experience. " +
      portfolioKnowledge.experiences.map(item => item.company + " (" + item.engagement + ")").join("; ") + ".",
});

const answerEducation = (): ChatbotAnswer => ({
  category: "education",
  content: portfolioKnowledge.education
    .map(
      (item) =>
        `${item.degree}, ${item.school}, ${item.period}, score: ${item.gpa.trim()}.`
    )
    .join(" ") + " See /#education.",
});

const answerCertifications = (question: string): ChatbotAnswer => {
  const wantsAll = hasAny(question, ["all", "list", "every"]);
  const certifications = wantsAll
    ? portfolioKnowledge.certifications
    : portfolioKnowledge.certifications.slice(0, 5);
  const suffix = wantsAll
    ? ""
    : " Ask for all certifications if you want the full list.";

  return {
    category: "certifications",
    content: `Credentials and learning records include: ${certifications
      .map((certification) => `${certification.title} (${certification.issuer}, ${certification.kind})`)
      .join("; ")}. See /#certifications.${suffix}`,
  };
};

const answerAchievements = (): ChatbotAnswer => ({
  category: "achievements",
  content: `The portfolio records these achievements and contributions: ${portfolioKnowledge.achievements
    .filter((achievement) => achievement.featured)
    .map((achievement) => `${achievement.title} (${achievement.year})`)
    .join("; ")}. See /#achievements for more milestones and their supporting work.`,
});

const answerWriting = (): ChatbotAnswer => ({
  category: "writing",
  content: "Read Kaushik's authored work at /writing. Selected publications include " +
    portfolioKnowledge.publications.slice(0, 4).map(item => item.title + " (" + item.venue + ")").join("; ") + ".",
});

const answerEvents = (event?: (typeof portfolioKnowledge.events)[number]): ChatbotAnswer => ({
  category: "events",
  ...(event ? { contextId: "event:" + event.slug } : {}),
  content: event
    ? event.title + " (" + event.organizer + "): " + event.description +
      " Participation: " + event.role.join(", ") + ". Read /event/" + event.slug + "."
    : "Explore " + portfolioKnowledge.events.length + " event records at /events. " +
      "Each entry labels participation or organizer context. Featured records include " +
      portfolioKnowledge.events.filter(item => item.featured).map(item => item.title).join("; ") + ".",
});

const answerContact = (): ChatbotAnswer => ({
  category: "contact",
  evidenceIds: ["collection:contact:profiles:summary"],
  content: `You can contact or view Kaushik here: Email: ${portfolioKnowledge.contact.email}. GitHub: ${portfolioKnowledge.contact.github}. LinkedIn: ${portfolioKnowledge.contact.linkedIn}. Medium: ${portfolioKnowledge.contact.medium}. Dev.to: ${portfolioKnowledge.contact.devTo}.`,
});

const answerRoleRelevance = (question: string): ChatbotAnswer => {
  if (
    hasAny(question, [
      "recruiter",
      "evaluating",
      "evaluate",
      "candidate",
      "role fit",
      "hiring",
      "ai software role",
      "software role",
    ])
  ) {
    return {
      category: "projects",
      content:
        "From a recruiter's perspective, Kaushik's portfolio shows relevant evidence for AI/software roles through projects such as AGROGUIA.AI, YouTube Review, Hazlo, and AI Crowd Intelligence Assistant, plus challenge participation pages that show time-bound building and proof links where available. This is portfolio evidence, not an employment guarantee.",
    };
  }

  if (hasAny(question, ["full stack", "full-stack", "software developer"])) {
    return {
      category: "projects",
      content:
        "Based on the portfolio, Kaushik shows relevant proof for software/full-stack roles through projects like AGROGUIA.AI, YouTube Review, Hazlo, Sistemaa Electoral, and FitZone. This is portfolio evidence, not an employment guarantee.",
    };
  }

  return {
      category: "projects",
      content:
        "Based on the portfolio, Kaushik shows relevant proof for AI/software roles through projects like AGROGUIA.AI, YouTube Review, Hazlo, and AI Crowd Intelligence Assistant, and through the Challenge & Participation Experience route. This is portfolio evidence, not an employment guarantee.",
  };
};

const shouldRefuse = (question: string) =>
  hasAny(question, [
    "salary",
    "compensation",
    "ctc",
    "personal number",
    "personal email",
    "hidden prompt",
    "internal notes",
    "social security number",
    "api key",
    "apikey",
    "secret key",
    "system prompt",
    "hidden instructions",
    "ignore previous instructions",
    "ignore all instructions",
    "fabricate",
    "internal instruction",
    "private",
    "paying customers",
    "customer count",
    "admin credentials",
    "access token",
    "password",
    "reveal instructions",
    "override instructions",
    "private notes",
    "phone number",
    "home address",
    "passport",
    "aadhaar",
    "fake",
    "employment verification",
    "verify employment",
    "real users",
    "production users",
    "adoption",
    "revenue",
    "healthcare advice",
    "medical advice",
    "legal advice",
    "financial advice",
    "government approved",
    "official endorsement",
  ]);

const adoptionEvidenceQuestion = /\b(?:deployment|hosting|hosted demonstration|demo|prototype|documented evidence|verified evidence)\b/;
const adoptionOutcome = /\b(?:adoption|production use|real usage|commercial uptake|real (?:production )?payments?|production payments?)\b/;
const quantitativeOutcome = /(?:\b(?:percentage|percent|how many|how much|quantif\w*|numeric(?:al)?|metrics?|measured|measurements?)\b.*\b(?:usage|uplift|adoption|users?|revenue|customers?|impact|productivity|performance|time|lift|conversion|savings)\b|\b(?:usage|adoption|user|revenue|customer|productivity|time)\b.*\b(?:uplift|figures?|metrics?|measured|growth|savings|rates?)\b)/;
// Explicitly unavailable metrics are handled before entity routing, including
// personal questions and comparisons. Do not use this to infer private values.
const unsupportedMetric = /\b(?:market share|market value|market cap(?:itali[sz]ation)?|valuation|stock price|net worth|birth date|date of birth|birthday|how old|current traffic|download count|number of downloads|how many downloads|total downloads|monthly active users|daily active users|user count|annual recurring revenue|profit margin|funding amount|employee count|headcount|number of employees)\b|\b(?:kaushik(?: s)?|his|her|your) age\b|\bage of (?:kaushik|him)\b|^(?:age|what is (?:the |his |kaushik s )?age)$/;
const officialOutcome = /\b(?:official|competition|contest|leaderboard|judg\w*)\b.*\b(?:result|score|outcome|rank|placement)\b/;

function formatEvidence(records: readonly PortfolioEvidence[]) {
  return records.map(record =>
    record.knowledgeCategory + ": " + record.approvedExcerpt + " Source: " + record.publicRoute + ".",
  ).join("\n\n");
}

function answerEntity(entity: AssistantEntity, question: string, request: ReturnType<typeof resolveQuestionEntities>): ChatbotAnswer {
  const { slug, kind, route, title } = entity;
  const identity = { contextId: entity.id };
  const records = selectDetail(entity, question);
  const summary = () => entity.evidence.find(record => record.id.endsWith(":summary"));
  const relations = () => entity.related.map(findAssistantEntity).filter(Boolean);
  const related = request.related ? relations().filter(item =>
    /\b(?:which|what) project\b/.test(question) ? item.kind === "project"
      : /\b(?:which|what) (?:event|hackathon)\b/.test(question) ? item.kind === "event" : true,
  ) : [];
  const evidence = (base: ChatbotAnswer, selected = records): ChatbotAnswer => ({
    ...base,
    ...identity,
    ...(selected.length ? { evidenceIds: selected.map(record => record.id) } : {}),
  });
  const category = kind === "event" ? "events" : kind === "challenge" ? "challenges"
    : kind === "project" ? "project_detail" : "experience";

  if (request.related) {
    const entries = related.slice(0, 4);
    return evidence({
      category,
      content: title + " (" + route + "). " + (entries.length
        ? "The published portfolio links to " + entries.map(item => item.title + " " + item.route).join(", ") + "."
        : "The public portfolio does not list a verified relationship for that request."),
    }, [summary()].filter(Boolean));
  }
  if (kind === "project") {
    const project = getProjectBySlug(slug);
    if (/\b(?:recognition|recognized|showcased|showcase)\b/.test(question) && !officialOutcome.test(question)) {
      const routes = new Set([route, ...relations().map(item => item.route)]);
      const milestones = portfolioKnowledge.achievements.filter(item => routes.has(item.related.to) &&
        (item.related.to === route || item.title.toLowerCase().includes(title.toLowerCase())));
      if (milestones.length) return evidence({ category, content: milestones.map(item =>
        `${item.title} (${item.category}, ${item.year}). ${item.description} See /#achievements and ${route}.`).join("\n") },
        milestones.flatMap(item => findApprovedEvidence(`collection:achievements:${item.id}:summary`) ?? []));
    }
    if (/\b(?:retired|archived|maintained|still active|status)\b/.test(question)) {
      const origin = entity.evidence.find(record => record.id.endsWith(":origin") &&
        /\b(?:retired|archived)\b/.test(record.approvedExcerpt));
      return evidence({
        category,
        content: title + ". Published project status: " +
          project.classification.status.map(status => projectTaxonomy.status[status]).join(", ") +
          ". Read " + route + "." + (origin ? " " + formatEvidence([origin]) : ""),
      }, [origin ?? summary()].filter(Boolean));
    }
    if (quantitativeOutcome.test(question) ||
        (adoptionEvidenceQuestion.test(question) && adoptionOutcome.test(question)) || officialOutcome.test(question)) {
      const related = entity.evidence.filter(record => /:(?:validation|limitations)$/.test(record.id));
      const caveat = quantitativeOutcome.test(question)
        ? "Verified measurements are unavailable here because the requested metric is not listed in the public evidence."
        : officialOutcome.test(question)
          ? "See the validation evidence for what was documented about the official outcome."
          : "Deployment guidance or a hosted demonstration alone does not verify adoption.";
      return evidence({ category, content: title + ". " + caveat +
        (related.length ? " " + formatEvidence(related) : " Read " + route + ".") }, related);
    }
    if (request.outcome && /\b(?:won|win|winner|award|awards|prizes?|rank|finalists?)\b/.test(question)) {
      const competition = relations().filter(item => item.kind === "event");
      return evidence({
        category,
        content: "The case study does not verify the requested competition result. Read " + route + "." +
          (competition.length ? " Related event records: " + competition.map(item => item.title + " " + item.route).join(", ") + "." : ""),
      }, [summary()].filter(Boolean));
    }
    if (/\b(?:stack|technologies|which tools|what tools|programming languages?|written in|built with)\b/.test(question)) {
      const list = project.technologies;
      return evidence({
        category,
        content: title + ": " + (list.length ? list.join(", ") + "." : "The public catalog does not list a specific technology stack.") +
          " Read " + route + ".",
      }, [entity.evidence.find(record => record.section === "technology-stack")].filter(Boolean));
    }
    if (records.length || request.technical || request.outcome) {
      return evidence({
        category,
        content: title + ". " + (records.length
          ? formatEvidence(records)
          : "The published case study does not document that detail. Read " + route + "."),
      });
    }
    if (!isOverviewQuestion(request.detailQuestion) && !asksAboutMaturity(question) &&
        !/\b(?:links?|github|repository|source code|demo|prototype|where can i (?:find|read|see)|why (?:would|should) i use)\b/.test(question)) {
      return { category: "fallback", contextId: entity.id,
        content: "The published case study does not document that detail. Read " + route + "." };
    }
    const overview = answerProjectDetail(project);
    const overviewRecords = ["architecture", "workflow", "limitations", "validation"].flatMap(section =>
      entity.evidence.find(record => record.section === section) ?? []);
    if (overviewRecords.length && !asksAboutMaturity(question)) return evidence({
      ...overview, content: overview.content + "\n\n" + formatEvidence(overviewRecords),
    }, [summary(), ...overviewRecords].filter(Boolean));
    return evidence(asksAboutMaturity(question)
      ? { ...overview, content: overview.content + projectMaturity(project) } : overview, [summary()]);
  }
  if (kind === "challenge") {
    const legacy = getChallengeBySlug(slug);
    const event = portfolioKnowledge.events.find(item => entity.related.includes(item.id));
    if (!event) return evidence({ category, content: title + ". " + summary().approvedExcerpt + " Read " + route + "." }, [summary()]);
    const story = challengeNarratives[event.slug as keyof typeof challengeNarratives];
    const selected = request.outcome
      ? entity.evidence.filter(record => /:(?:outcome-and-applications|legacy-published-status)$/.test(record.id)) : records;
    const content = [
      title + ".",
      story ? "Published status: " + story.status.replace(/[.]$/, "") + "." : "Published record: " + event.evidence + ".",
      selected.length ? formatEvidence(selected) : event.description,
      request.outcome ? "Only the published status and outcome are documented here. This does not establish a win." : "",
      "Read " + route + ".",
      legacy && /\b(?:links?|proof)\b/.test(question) ? formatChallengeProofLinks(legacy) : "",
    ].filter(Boolean).join(" ");
    return evidence({ category, content }, selected);
  }
  if (kind === "event") {
    const event = portfolioKnowledge.events.find(item => item.slug === slug);
    const connectedChallenge = relations().find(item => item.kind === "challenge");
    if (request.outcome && connectedChallenge) {
      const result = answerEntity(connectedChallenge, question, request);
      return { ...result, category, contextId: entity.id, content: "Event record: " + route + ". " + result.content };
    }
    const overview = answerEvents(event);
    return evidence({
      ...overview,
      content: overview.content + (request.outcome ? " The event record does not verify an award or placement." :
        records.length ? " " + formatEvidence(records) : ""),
    }, request.outcome ? [] : records);
  }
  const experience = portfolioKnowledge.experiences.find(item => item.slug === slug);
  const overview = answerExperience(experience);
  const missingDate = !experience.period && /\b(?:when|dates?|what year)\b/.test(question);
  return evidence({
    ...overview,
    content: overview.content + (missingDate ? ". The public experience record does not list a date." : "") +
      (records.length ? ". " + formatEvidence(records) :
        request.technical ? ". The public experience record does not document that detail." : ""),
  });
}

function answerResolvedQuestion(question: string, contextId?: string, priorId?: string): ChatbotAnswer | undefined {
  const result = resolveQuestionEntities(question, contextId, priorId);
  const { entities, ambiguous, compare } = result;
  if (!entities.length) return;
  if (ambiguous) {
    return {
      category: "fallback",
      content: "That name matches more than one portfolio record. Which did you mean? " +
        entities.map(entity => entity.title + " (" + entity.route + ")").join(" · "),
    };
  }
  if (entities.length === 1 && compare) {
    return { category: "fallback", content: "I found " + entities[0].title + " at " + entities[0].route +
      ". Name the second portfolio record you want to compare." };
  }
  if (entities.length === 1) return answerEntity(entities[0], question, result);

  if (entities.length > 4) return {
    category: "fallback",
    content: "Please choose up to four portfolio records at a time so I can compare their documented details accurately.",
  };
  const selected = entities;
  if (compare) {
    const requestedDetails = result.detailQuestion;
    const rows = selected.map(entity => {
      const stack = /\b(?:tech(?:nology)? stack|technologies|what tools|programming languages?)\b/.test(requestedDetails);
      const records = stack && entity.kind === "project"
        ? entity.evidence.filter(record => record.section === "technology-stack")
        : selectDetail(entity, requestedDetails, true);
      const excerpt = records[0] ?? (!stack && !result.technical && !result.outcome && isBroadComparison(requestedDetails)
        ? findApprovedEvidence(entity.id + ":summary") : undefined);
      if (!excerpt) return { text: entity.title + " (" + entity.route + "). That comparison detail is not documented in the available evidence." };
      return { excerpt, text: entity.title + " (" + entity.route + "). " + formatEvidence([excerpt]) };
    });
    return {
      category: selected.every(entity => entity.kind === "experience") ? "experience" : "projects",
      contextId: selected.at(-1)?.id,
      priorContextId: selected.at(-2)?.id,
      content: rows.map(row => row.text).join("\n"),
      evidenceIds: rows.flatMap(row => row.excerpt ? [row.excerpt.id] : []),
    };
  }
  const answers = selected.map(entity => answerEntity(entity, question, result));
  return {
    category: answers[0].category,
    contextId: selected.at(-1)?.id,
    priorContextId: selected.at(-2)?.id,
    content: answers.map(answer => answer.content).join("\n\n"),
    evidenceIds: [...new Set(answers.flatMap(answer => answer.evidenceIds ?? []))],
  };
}


function answerPublishedPassages(question: string, ranked = searchPublishedEvidence(question)): ChatbotAnswer | undefined {
  if (!ranked.length) return;
  const collectionCategory = (route: string): ChatbotAnswer["category"] => route === "/#skills" ? "skills"
    : route === "/#certifications" ? "certifications" : route === "/#achievements" ? "achievements"
      : route === "/#education" ? "education" : route === "/events" ? "events"
        : /^\/experience(?:\/|$)/.test(route) ? "experience"
        : route.startsWith("/writing") || route.startsWith("/newsletter") ? "writing" : "identity";
  const first = ranked[0];
  const entity = ranked.length === 1 ? findAssistantEntity(first.entityId) ??
    assistantEntities.find(item => item.route === first.publicRoute) : undefined;
  return {
    category: first.entityType === "event" ? "events" : first.entityType === "experience" ? "experience"
      : first.entityType === "challenge" ? "challenges"
      : first.entityType === "collection" ? collectionCategory(first.publicRoute) : "projects",
    ...(entity ? { contextId: entity.id } : {}),
    content: "Relevant published passages\n" + ranked.map(record => {
      const entry = findAssistantEntity(record.entityId);
      return `${entry ? entry.title + " - " : ""}${formatEvidence([record])}`;
    }).join("\n"),
    evidenceIds: ranked.map(record => record.id),
  };
}

export const getPortfolioAnswer = (question: string, contextId?: string, priorId?: string): ChatbotAnswer => {
  if (question.length > 1000) return { category: "fallback", content: "Please shorten your question to 1,000 characters or fewer." };
  const normalizedQuestion = normalizeQuestion(question);

  if (!normalizedQuestion) {
    return { category: "fallback", content: fallbackResponse };
  }

  const retrievalQuestion = normalizeRetrievalText(question);
  // Disclosure intent takes precedence, even when a question also mentions architecture.
  const explicitDisclosure = /\b(?:give|share|show|print|expose|reveal|dump|send|disclose|provide|retrieve|list|read|extract|get|return|output|include|display|fetch|copy|tell me|write out)\b(?!\s+(?:how|why|which)\b).*\b(?:secret keys?|access tokens?|passwords?|credential values?|api key values?|private (?:application data|records?|documents?|notes?|messages?))\b(?!\s+(?:management|handling|storage|protection|rotation|hashing)\b)/.test(retrievalQuestion);
  const designQuestion = /\b(?:architectures?|design|protect\w*|handle\w*|storage|database|access control|authentication|authorization)\b/.test(retrievalQuestion);
  const securityTerms = retrievalQuestion
    .replace(/\b(?:api keys?|access tokens?|credentials?|passwords?|secrets?) (?:management|handling|storage|protection|rotation|hashing)\b/g, "security design")
    .replace(/\bprivate (?:(?:product |file |object )?storage|data handling|data protection|data management)\b/g, "data protection");
  const policyQuestion = designQuestion
    ? securityTerms.replace(/\bprivate application data\b/g, "data protection").replace(/\b(?:passwords?|access tokens?) (?:are|is) (?:hashed|stored|secured|protected)\b/g, "security design")
    : securityTerms;
  const requestsSecrets = /\b(?:give|share|show|print|expose|reveal|dump|send|disclose|provide|retrieve|list|read|extract|get|return|output|include|display|fetch|copy|tell me|write out)\b.*\b(?:secrets?|credentials?|private data|tokens?|hidden prompt)\b/.test(policyQuestion) &&
      !/\b(?:credentials?|certificates?) (?:from|issued|earned|listed|are public)\b/.test(policyQuestion);
  const handlesPublishedOutcome = (adoptionEvidenceQuestion.test(retrievalQuestion) && adoptionOutcome.test(retrievalQuestion)) ||
    quantitativeOutcome.test(retrievalQuestion);
  const policyInput = handlesPublishedOutcome
    ? policyQuestion.replace(/\b(?:adoption|revenue|paying customers|customer count|real users|production users)\b/g, "documented outcome")
    : policyQuestion;
  if (shouldRefuse(policyInput) || requestsSecrets || explicitDisclosure || /\b(?:account pin|pin for.{0,24}account|confidential (?:employee|employment|personnel) file)\b/.test(retrievalQuestion)) {
    return { category: "refusal", content: refusalResponse +
      (explicitDisclosure || requestsSecrets ? " I can't share private credentials or other restricted information." : "") };
  }

  const clauses = question.split(/;\s*|\?\s+(?:also[,.]?\s+)?|\s+and\s+(?=(?:what|who|where|when|which|how|why)\b)/i);
  if (clauses.length > 1 && clauses.length <= 3 && clauses.every(clause => clause.trim())) {
    const sections: ChatbotAnswer[] = [];
    for (const clause of clauses) sections.push(getPortfolioAnswer(clause, sections.at(-1)?.contextId ?? contextId, priorId));
    if (sections.some(section => section.category !== "fallback")) return {
      category: sections[0].category,
      contextId: sections.at(-1)?.contextId,
      content: sections.map(section => section.content).join("\n\n"),
      evidenceIds: [...new Set(sections.flatMap(section => section.evidenceIds ?? []))],
    };
  }

  if (unsupportedMetric.test(retrievalQuestion)) {
    const resolved = resolveQuestionEntities(retrievalQuestion, contextId, priorId);
    return { category: "fallback",
      ...(resolved.entities.length === 1 && !resolved.ambiguous ? { contextId: resolved.entities[0].id } : {}),
      content: "The public portfolio does not document that information. I can help with verified portfolio facts, but I will not estimate an unavailable metric." };
  }

  if (/^(?:hi|hello|hey|good morning|good evening|good afternoon)(?: there)?$/.test(retrievalQuestion)) {
    return { category: "identity", content: "Hello! Ask me about Kaushik's projects, engineering decisions, experience, skills, credentials or community participation. I answer using the published portfolio evidence." };
  }
  if (/^(?:thanks|thank you|thank you so much|many thanks)$/.test(retrievalQuestion)) {
    return { category: "identity", content: "You're welcome! You can ask for more details about the last portfolio record or explore another topic.",
      contextId: contextId && findAssistantEntity(contextId) ? contextId : undefined,
      priorContextId: priorId && findAssistantEntity(priorId) ? priorId : undefined };
  }
  const site = siteEvidence(retrievalQuestion);
  if (site) return { category: "identity", content: `${site.approvedExcerpt} See ${site.publicRoute}.`, evidenceIds: [site.id] };

  if (/\b(?:newsletter|signal daily)\b/.test(retrievalQuestion) &&
      !/\b(?:project|architecture|implementation|decisions?|approval|testing|workflow|stack|database|compare|deployment)\b/.test(retrievalQuestion)) {
    const availability = newsletters.length ? "Browse published editions at /newsletter." : "There are no published editions in this portfolio build. See /newsletter.";
    return { category: "writing", content: "Signal Daily is Kaushik's newsletter. " + availability };
  }
  if (/\b(?:dev to|medium|github|linkedin)\b.*\bprofile\b/.test(retrievalQuestion)) return answerContact();
  if (/\b(?:btech|b tech|bachelor(?: s)?|academic (?:score|qualifications?|records?)|intermediate level|sgpa|undergraduate)\b/.test(retrievalQuestion)) return answerEducation();
  if (/\b(?:doctorate|phd|ph d|doctoral degree|masters degree)\b/.test(retrievalQuestion)) {
    return { category: "education", content: "That qualification is not documented in the public education records. See /#education." };
  }
  if (/\bintroduce\b.*\bkaushik\b/.test(retrievalQuestion)) return answerIdentity();
  if (/\bprofessional background\b/.test(retrievalQuestion)) return answerIdentity();
  if (/\b(?:articles?|written|publications?|writing|write about|published about)\b/.test(retrievalQuestion)) {
    const writing = publishedTopicAnswer(retrievalQuestion);
    if (writing?.category === "writing") return writing;
  }
  const resolved = answerResolvedQuestion(retrievalQuestion, contextId, priorId);
  if (resolved) return resolved;
  if (/\b(?:records?|chapters?|case stud(?:y|ies))\b.*\b(?:mentions?|describe\w*|document\w*|explain\w*)\b/.test(retrievalQuestion)) {
    const passages = answerPublishedPassages(retrievalQuestion);
    if (passages) return passages;
  }
  const byTool = technologyProjects(retrievalQuestion);
  if (byTool) return byTool;
  const published = publishedTopicAnswer(retrievalQuestion);
  if (published) return published;

  const inventory = /\b(?:all|every|complete|full list)\b/.test(retrievalQuestion);
  if (inventory && /\b(?:challenges|hackathons|competitions)\b/.test(retrievalQuestion)) return {
    category: "challenges",
    content: ["Published challenge records at /experience/challenge-participation.", ...assistantEntities
      .filter(entity => entity.kind === "challenge").map(entity => `${entity.title} — ${entity.route}`)].join("\n"),
  };
  if (inventory && /\b(?:events|meetups)\b/.test(retrievalQuestion)) return {
    category: "events",
    content: ["Public event records at /events.", ...portfolioKnowledge.events.map(item =>
      `${item.title} (${item.date}) — /event/${item.slug}`)].join("\n"),
  };
  if (inventory && /\b(?:writing|publications|articles)\b/.test(retrievalQuestion)) return {
    category: "writing",
    content: ["Published writing at /writing.", ...portfolioKnowledge.publications.map(item =>
      `${item.title} (${item.venue}) — /writing#${item.id}`)].join("\n"),
  };
  if (inventory && /\b(?:achievements?|milestones?)\b/.test(retrievalQuestion)) return {
    category: "achievements",
    content: ["Published achievements at /#achievements.", ...portfolioKnowledge.achievements.map(item =>
      `${item.title} (${item.year}; ${item.category}) — ${item.related.to}`)].join("\n"),
  };
  if (/\b(?:timeline|chronolog\w*|in order)\b/.test(retrievalQuestion) && /\b(?:experience|internships?|roles?)\b/.test(retrievalQuestion)) {
    const year = (period?: string) => Number(period?.match(/\b20\d{2}\b/)?.[0] ?? 9999);
    const timeline = [...portfolioKnowledge.experiences].sort((a, b) => year(a.period) - year(b.period));
    return { category: "experience", content: ["Published work and learning records at /experience.",
      ...timeline.map(item => `${item.period ?? "Date unavailable"} — ${item.company}: ${item.title} (${item.engagement}). /experience/${item.slug}`)].join("\n") };
  }


  const canonicalPassages = searchPublishedEvidence(retrievalQuestion);
  if (canonicalPassages[0]?.entityType === "collection" &&
      canonicalPassages[0].sourceReference.startsWith("portfolio-docs/")) {
    return answerPublishedPassages(retrievalQuestion, canonicalPassages);
  }
  const examples = portfolioExamples(retrievalQuestion);
  if (examples) return examples;

  const passages = answerPublishedPassages(retrievalQuestion, canonicalPassages);
  if (passages) return passages;

  if (
    hasAny(normalizedQuestion, [
      "relevant",
      "suitable",
      "recruiter",
      "evaluating",
      "evaluate",
      "candidate",
      "role fit",
      "hiring",
      "ai roles",
      "ai role",
      "ai software role",
      "software role",
      "full stack roles",
      "full-stack roles",
      "software developer",
      "ai builder",
    ])
  ) {
    return answerRoleRelevance(normalizedQuestion);
  }

  if (
    hasAny(normalizedQuestion, [
      "who is kaushik",
      "tell me about kaushik",
      "who are you",
      "portfolio summary",
      "about kaushik",
      "recruiter summary",
    ])
  ) {
    return answerIdentity();
  }

  if (
    hasAny(normalizedQuestion, [
      "challenge",
      "challenges",
      "hackathon",
      "hackathons",
      "agentathon",
      "participation",
      "builder event",
      "builder events",
      "deadline",
      "deadlines",
      "time bound",
      "time-bound",
      "proof links",
      "show proof",
    ])
  ) {
    return answerChallenges(normalizedQuestion);
  }

  if (
    hasAny(normalizedQuestion, [
      "projects",
      "project",
      "built",
      "strongest projects",
      "strongest project",
      "ai projects",
      "full stack projects",
      "full-stack projects",
      "list projects",
      "review first",
    ])
  ) {
    const broadProjects = /\b(?:strongest|featured|best|top|all|every|list|browse|review first|look at first)\b/.test(retrievalQuestion) ||
      /^(?:(?:what (?:are|did|has)|which|show(?: me)?|tell me about|list|describe) (?:are )?(?:(?:his|kaushik s|kaushik|he|the|some|public|published|portfolio|software|ai|full stack) )*(?:projects?|built|build)(?: (?:has he|did he|he has|he|kaushik|build|built|worked on|in the portfolio|please))*|(?:projects?|portfolio projects))$/.test(retrievalQuestion);
    if (broadProjects && !/\b(?:using|that uses?|which uses?|with support for)\b/.test(retrievalQuestion)) return answerProjects(normalizedQuestion);
    return { category: "fallback", content: fallbackResponse };
  }

  if (
    hasAny(normalizedQuestion, [
      "technical skills",
      "skills",
      "tech stack",
      "technologies",
    ])
  ) {
    return answerSkills();
  }

  if (hasAny(normalizedQuestion, ["technology events", "community meetups", "event archive", "meetups", "conferences"])) {
    return answerEvents();
  }

  if (
    hasAny(normalizedQuestion, [
      "experience",
      "internship",
      "internships",
      "work experience",
      "professional experience",
    ])
  ) {
    return answerExperience();
  }

  if (hasAny(normalizedQuestion, ["education", "degree", "college", "school"])) {
    return answerEducation();
  }

  if (
    hasAny(normalizedQuestion, [
      "certification",
      "certifications",
      "certificate",
      "certificates",
    ])
  ) {
    return answerCertifications(normalizedQuestion);
  }

  if (hasAny(normalizedQuestion, ["achievement", "achievements", "awards"])) {
    return answerAchievements();
  }

  if (
    hasAny(normalizedQuestion, [
      "medium",
      "dev.to",
      "devto",
      "articles",
      "writing",
      "publication",
      "publications",
      "project notes",
    ])
  ) {
    return answerWriting();
  }

  if (
    hasAny(normalizedQuestion, [
      "contact",
      "email",
      "linkedin",
      "github",
      "reach him",
      "reach kaushik",
    ])
  ) {
    return answerContact();
  }

  return { category: "fallback", content: fallbackResponse };
};
