import { assistantCollections, assistantEntities, findAssistantEntity, isPublicEvidence, type AssistantEntity, type PortfolioEvidence } from "../data/assistantEvidence.js";
import { projectTaxonomy } from "../data/projectTaxonomy.js";
import { portfolioKnowledge } from "../data/portfolioKnowledge.js";

export function normalizeRetrievalText(input: string) {
  return input.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/\b(?:architected|architecting)\b/g, "architecture").replace(/\bhackathons\b/g, "hackathon");
}

type EntityKind = AssistantEntity["kind"];
type AliasMatch = { entity: AssistantEntity; start: number; end: number; rank: number };
const aliases = assistantEntities.flatMap(entity => {
  const names = new Map<string, number>();
  for (const [terms, rank] of [[[entity.slug, entity.title], 4], [entity.aliases, 3]] as const) {
    for (const term of terms) {
      const name = normalizeRetrievalText(term);
      if (name.length >= 3 && !names.has(name)) names.set(name, rank);
      if (entity.kind === "event" || entity.kind === "challenge") {
        const withoutYear = name.replace(/ 20\d{2}$/, "");
        if (withoutYear !== name && withoutYear.length >= 8 && !names.has(withoutYear)) names.set(withoutYear, rank - 1);
      }
    }
  }
  return [...names].map(([name, rank]) => ({ entity, name, rank, parts: name.split(" ") }));
});

const questions = {
  compare: /\b(?:contrast|compar\w*|differ\w*|versus|vs|side by side|similarities)\b/,
  related: /\b(?:related|associated|connected|relationship|linked|(?:which|what) (?:project|event|hackathon))\b/,
  outcome: /\b(?:awards?|prizes?|won|win|winner|rank|finalists?|placement|outcomes?|result|selected|status)\b/,
  technical: /\b(?:architecture|structured|system design|database|schema|frontend|backend|integrations?|api|algorithm|workflow|agent|machine learning|models?|stack|implemented|implementation|security|authentication|authorization|test\w*|deploy\w*|decisions?|limitations?|contribut\w*|kubernetes|k8s)\b/,
};

const explicitArchitecture = /\b(?:architectures?|architecturally|architectural|system design|system structure|components?|service boundaries)\b/;
const oversight = /\b(?:oversight|automation controls?|human (?:review|approval|control)|policy checks?)\b/;

const topics = [
  ["limitations", /\b(?:missing from|limitations?|constraints?|drawbacks?|shortcomings?|weaknesses?|challenges faced|caveats?|what can(?:not| t))\b/],
  ["decisions", /\b(?:untrusted|approvals?|stale|credentials?|api key management|prevents?|prompt injection|private data)\b/],
  ["validation", /\b(?:test\w*|deploy\w*|validat\w*|quality assurance|hosting|verification|checked|evaluated)\b/],
  ["architecture", /\b(?:storing|storage|database|front ?end|back ?end|algorithm)\b/],
  ["limitations", /\b(?:missing|uncertain|unavailable|verified|confirmed)\b/],
  ["architecture", /\b(?:architectures?|architecturally|architectural|system design|system structure|components?|service boundaries|put together|structured|under the hood)\b/],
  ["decisions", /\b(?:trade offs?|decisions?|why (?:did|use|was|choose)|design choice|security|authentication|authorization|privacy|reliability)\b/],
  ["contribution", /\b(?:contribut\w*|my role|his role|kaushik s role|who built|ownership|his work|what did he do)\b/],
  ["workflow", /\b(?:workflows?|steps?|agent flow|how does|how did|process|pipeline)\b/],
  ["implementation", /\b(?:impl[ea]ment\w*|frontend|back ?end|database|persistence|schema|api|models?|ml|integrat\w*|algorithms?|agent)\b/],
  ["origin", /\b(?:origin|motivation|why build|started|began)\b/],
  ["background", /\b(?:objectives?|problems?|purpose|background|goals?|use cases?|intended audience|built for|solve[ds]?)\b/],
  ["milestones", /\b(?:milestones?|versions?|maintenance|retired|history)\b/],
] as const;

function preferredKind(question: string): EntityKind | undefined {
  if (/\b(?:what happened at|events?|meetups?|conferences?|roadshow|workshop)\b/.test(question) &&
      !/\b(?:which event|which hackathon|what event|what project|which project)\b/.test(question)) return "event";
  if (/\b(?:experience|internship|training|job simulation)\b/.test(question)) return "experience";
  if (/\b(?:challenge|hackathon|agentathon|participation|competition|proof)\b/.test(question) &&
      !/\b(?:which event|which hackathon)\b/.test(question)) return "challenge";
  if (/\bprojects?\b/.test(question) || projectTopic(question)) return "project";
}

function oneEdit(a: string, b: string) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  const first = [...a].findIndex((letter, i) => letter !== b[i]);
  const index = first < 0 ? a.length : first;
  if (a.length === b.length) {
    return a.slice(index + 1) === b.slice(index + 1) ||
      (a[index] === b[index + 1] && a[index + 1] === b[index] && a.slice(index + 2) === b.slice(index + 2));
  }
  return a.length > b.length ? a.slice(index + 1) === b.slice(index) : a.slice(index) === b.slice(index + 1);
}

function findMatches(question: string, preferred?: EntityKind) {
  const input = " " + question + " ";
  const direct: AliasMatch[] = [];
  for (const { entity, name, rank } of aliases) {
    const start = input.indexOf(" " + name + " ");
    if (start >= 0) direct.push({ entity, start, end: start + name.length, rank });
  }
  const mixed = questions.compare.test(question) || questions.related.test(question);
  const tokens = [...question.matchAll(/\b[a-z0-9]+\b/g)].slice(0, 80);
  const fuzzy: AliasMatch[] = [];
  // Permit a single typo in a complete alias, including multi-word names.
  // Exact spans always win; never fuzzy-match a generic short term.
  if (!direct.length || questions.compare.test(question)) {
    for (const { entity, name, parts } of aliases) {
      if (preferred && preferred !== entity.kind && !mixed) continue;
      if (parts.length > 6 || name.length < 5) continue;
      for (let i = 0; i + parts.length <= tokens.length; i++) {
        const start = tokens[i].index!;
        const last = tokens[i + parts.length - 1];
        const end = last.index! + last[0].length;
        if (direct.some(match => match.start < end && start < match.end)) continue;
        let edits = 0;
        for (let j = 0; j < parts.length && edits <= 1; j++) {
          const token = tokens[i + j][0];
          if (parts[j] !== token) edits += parts[j].length >= 5 && !stopwords.has(token) && oneEdit(parts[j], token) ? 1 : 2;
        }
        if (edits === 1) fuzzy.push({ entity, start, end, rank: 1 });
      }
    }
  }
  const all = [...direct, ...fuzzy];
  const preferredMatches = all.filter(match => match.entity.kind === preferred);
  const pool = !mixed && preferredMatches.length ? preferredMatches : all;
  const best = new Map<string, AliasMatch>();
  for (const match of pool) {
    const coversMatch = pool.some(other =>
      other.entity.id !== match.entity.id && other.start <= match.start && other.end >= match.end &&
      other.end - other.start > match.end - match.start &&
      (match.rank === 1 || other.rank > 1),
    );
    if (coversMatch) continue;
    const current = best.get(match.entity.id);
    if (!current || current.rank < match.rank ||
        (current.rank === match.rank && current.end - current.start < match.end - match.start)) {
      best.set(match.entity.id, match);
    }
  }
  return [...best.values()].sort((a, b) => a.start - b.start || b.rank - a.rank);
}

const followUp = /^(?:(?:and |also )?(?:what about (?:it|that|this|its \w+)|(?:show|share|provide)(?: me)? (?:its|the) (?:links?|proof|details|architecture|workflow|implementation)|(?:its|the) (?:links?|proof|details|architecture|workflow|implementation)|(?:more|tell me more)(?: about (?:it|that|this))?)|(?:how|where|when|what) (?:is|was|does|did) (?:it|that|this|its)\b.*)$/;
const topicFollowUp = /^(?:(?:and|also) )?(?:(?:could|can|would) you )?(?:more (?:details|information) (?:about|on)|(?:elaborate|expand) (?:on|about)|go deeper (?:into|on)|tell me (?:a bit )?more about|walk me through|what about|how about|what (?:are|were|is|was)) (?:the |its |that |this )?(?:architecture|system design|technology stack|tech stack|workflow|implementation|limitations|tests?|testing|validation|deployment|contributions?|background|motivation|decisions?|security)(?: please)?$/;
const shortFollowUp = /^(?:and |also )?(?:(?:what about|tell me about|explain|describe|show(?: me)?) (?:the )?)?(?:architecture|tech(?:nology)? stack|technologies|implementation|workflow|limitations|testing|deployment|contributions?|background|motivation|more details|go deeper)(?: please)?$/;

export function resolveQuestionEntities(question: string, contextId?: string, priorId?: string) {
  const preference = preferredKind(question) ??
    (/^(?:tell me about|what is|describe|explain) [a-z0-9]{5,24}$/.test(question) ? "project" : undefined);
  const matches = findMatches(question, preference);
  const exactBeforeContext = matches.length > 0;
  const compare = questions.compare.test(question);
  const scoped = /\b(?:it|its|this project|that project|this event|that challenge|this system|that system)\b/.test(question) &&
    (projectTopic(question) || questions.related.test(question) || questions.outcome.test(question) || questions.technical.test(question));
  const current = contextId && findAssistantEntity(contextId);
  const previous = priorId && findAssistantEntity(priorId);
  if (compare && current) {
    if (previous && previous !== current && !matches.length && /\b(?:both|those two|them|they|these two)\b/.test(question)) {
      matches.push({ entity: previous, start: -2, end: -2, rank: 4 }, { entity: current, start: -1, end: -1, rank: 4 });
    } else if (matches.length === 1 && matches[0].entity !== current && /\b(?:it|its|this|that)\b/.test(question)) {
      matches.unshift({ entity: current, start: -1, end: -1, rank: 4 });
    }
  }
  const context = !exactBeforeContext && !compare && current && (followUp.test(question) || shortFollowUp.test(question) || topicFollowUp.test(question) || /^(?:does|did|can|could|would|will|is|was|has) (?:it|this project|that project)\b/.test(question) || scoped) ? current : undefined;
  const independent = matches.some((entry, i) => i > 0 && entry.start > matches[i - 1].end);
  // An event and its explicitly linked competition can share an alias. Resolve
  // that intent by kind. Unrelated editions sharing a span remain ambiguous.
  let chosen = matches;
  if (!compare && !independent && (!preference || questions.outcome.test(question) || questions.related.test(question)) && matches.length > 1) {
    const eventMatch = matches.find(value => value.entity.kind === "event");
    if (eventMatch && matches.every(value => value === eventMatch || eventMatch.entity.related.includes(value.entity.id))) {
      chosen = [eventMatch];
    }
  }
  return {
    entities: context ? [context] : chosen.map(value => value.entity),
    detailQuestion: withoutMatchedNames(question, chosen),
    ambiguous: chosen.some((entry, i) => chosen.slice(i + 1).some(other =>
      entry.start === other.start || (entry.start < other.end && other.start < entry.end))),
    compare,
    related: questions.related.test(question),
    outcome: questions.outcome.test(question),
    technical: questions.technical.test(question) || Boolean(question.match(unknownTechnology)),
  };
}

// Distinguish broad invitations from specific questions whose detail was not
// found. Removing resolved spans also handles misspelled project names.
function withoutMatchedNames(question: string, matches: readonly AliasMatch[]) {
  // Replace spans without offset changes, even if an ambiguous alias overlaps.
  return [...question].map((letter, index) => matches.some(match => index >= match.start && index < match.end) ? " " : letter)
    .join("").replace(/\s+/g, " ").trim();
}

export function isOverviewQuestion(remaining: string) {
  return /^(?:(?:tell me about|what is|what are|describe|explain|introduce|overview of|give me (?:an? )?(?:overview|summary) of|show me|what about|more|tell me more)(?: (?:the|this|that|it|its|projects?|case stud(?:y|ies)|about|and|also|please|s))*|(?:the |this |that )?(?:projects?|it|case study))?$/.test(remaining);
}

export function isBroadComparison(question: string) {
  return !words(question).some(word => !/^(?:compare|comparison|comparing|contrast|contrasting|different|difference|differences|versus|both|two|three|four|them|they|these|those|side|similarities|similar|projects?|records?|between|with|than|each|other|also|in|terms|it|s)$/.test(word));
}

function projectTopic(question: string) {
  return topics.find(([, pattern]) => pattern.test(question))?.[0];
}

const stopwords = new Set("about are and can could did does for from had has have his how into kaushik its that the their this use was were what when where which who why you would should please tell describe explain show details detail more".split(" "));
const synonyms: Readonly<Record<string, string>> = {
  rag: "retrieval retrieval augmented generation", k8s: "kubernetes", postgres: "postgresql", cv: "recruiter",
  ui: "interface", db: "database", tutorial: "walkthrough", tour: "walkthrough", revisit: "replay", restart: "replay", chatbot: "assistant", meetup: "community meetup", meetups: "community meetup", attendees: "attendance participation",
  attendance: "attendance participation", organizers: "organizer", organised: "organizer", organisers: "organizer",
  fortnightly: "15 days", persisted: "storage persists", persisting: "storage persists", stores: "storage stores",
};

function words(text: string) {
  return [...new Set(normalizeRetrievalText(text).split(" ")
    .filter(word => word.length >= 3 && !stopwords.has(word))
    .flatMap(word => (synonyms[word] ?? word).split(" "))
    .map(word => word.replace(/^test(?:ed|ing|s)$/, "test").replace(/^deploy(?:ed|ing|ments?)$/, "deploy")
      .replace(/^model(?:s|ed|ing|ling)$/, "model").replace(/^topics$/, "topic")))];
}

function buildLexicalIndex() {
  const records = [...assistantEntities.flatMap(entity => entity.evidence), ...assistantCollections];
  const postings = new Map<string, { id: string; weight: number; length: number }[]>();
  let totalLength = 0;
  for (const record of records) {
    const body = words(record.approvedExcerpt);
    const title = new Set(words(`${record.knowledgeCategory ?? ""} ${record.section ?? ""}`));
    totalLength += body.length;
    for (const word of new Set([...body, ...title])) {
      const entries = postings.get(word) ?? [];
      entries.push({ id: record.id, weight: title.has(word) ? 2 : 1, length: body.length });
      postings.set(word, entries);
    }
  }
  return { postings, count: records.length, average: totalLength / records.length };
}

let lexicalIndex: ReturnType<typeof buildLexicalIndex> | undefined;
function lexicalScores(query: readonly string[], scope?: string) {
  const { postings, count, average } = lexicalIndex ??= buildLexicalIndex();
  const scores = new Map<string, number>();
  for (const word of query) {
    const entries = postings.get(word);
    if (!entries) continue;
    const idf = Math.log(1 + (count - entries.length + .5) / (entries.length + .5));
    for (const { id, weight, length } of entries) {
      if (scope && !id.startsWith(scope + ":")) continue;
      const score = idf * weight * 2.2 / (weight + 1.2 * (.25 + .75 * length / average));
      scores.set(id, (scores.get(id) ?? 0) + score);
    }
  }
  return scores;
}

export function siteEvidence(question: string) {
  if (/\b(?:event|meetup|challenge|competition) archive\b/.test(question)) return;
  const newsletter = /\b(?:newsletter|signal daily)\b/.test(question);
  const feature = newsletter ? /\b(?:filters?|topics?|search)\b/
    : /\b(?:walkthrough|tour|replay|cursor tracking|pause minime|dark mode|light mode|chatbot|assistant|archive|navigation|redirect)\b/;
  if (!feature.test(question)) return;
  const query = words(question);
  const route = newsletter ? "/newsletter"
    : /\bproject archive\b/.test(question) ? "/projects" : undefined;
  const scores = lexicalScores(query, "collection:site");
  const [best] = assistantCollections.filter(record => (!route || route === record.publicRoute) && (scores.get(record.id) ?? 0) >= 5 &&
    words(`${record.knowledgeCategory} ${record.approvedExcerpt}`).filter(word => query.includes(word)).length >= 2)
    .sort((a, b) => scores.get(b.id)! - scores.get(a.id)!);
  return best;
}

export function searchPublishedEvidence(question: string) {
  if (!/\b(?:what|which|where|how|why|who|when|show|find|examples?|evidence|explain|describe|tell me|point me)\b/.test(question)) return [];
  if (/\b(?:someone else|another person|not in (?:this|the) portfolio|outside (?:this|the) portfolio)\b/.test(question)) return [];
  const query = words(question).filter(word => !/^(?:projects?|examples?|evidence|show|find|listed|portfolio|published|case|study|studies|events?|meetups?|articles?|writing|publications?|experience|internships?|technical|behind|build|concept|uses|used|theory|point|comparing|exact)\b$/.test(word));
  if (query.length < 2) return [];
  const kind = preferredKind(question);
  const scope = kind ? kind : /\b(?:writing|articles?|publications?)\b/.test(question) ? "collection:writing" : undefined;
  const scores = lexicalScores(query);
  const { postings, count } = lexicalIndex!;
  const distinctive = new Set(query.filter(word => (postings.get(word)?.length ?? count) <= Math.max(3, count * .09)));
  const candidates = (scope === "collection:writing" ? assistantCollections : [
    ...assistantEntities.flatMap(entity => entity.evidence),
    ...assistantCollections.filter(record => record.sourceReference.startsWith("portfolio-docs/")),
  ])
    .filter(record => {
      const canonicalRouteMatches = record.entityType === "collection" &&
        record.sourceReference.startsWith("portfolio-docs/") &&
        ((scope === "event" || scope === "challenge") && /^\/events?(?:\/|$)/.test(record.publicRoute) ||
          scope === "experience" && /^\/experience(?:\/|$)/.test(record.publicRoute) ||
          scope === "project" && /^\/projects?(?:\/|$)/.test(record.publicRoute));
      if (!isPublicEvidence(record) || (scope && !record.id.startsWith(scope + ":") && !canonicalRouteMatches)) return false;
      if ((scores.get(record.id) ?? 0) < 7) return false;
      const matched = words(record.approvedExcerpt + " " + record.knowledgeCategory).filter(word => query.includes(word));
      return matched.length >= 2 && matched.some(word => distinctive.has(word));
    })
    .sort((a, b) => scores.get(b.id)! - scores.get(a.id)!);
  // A canonical collection that directly answers a question is sufficient.
  // Do not append weaker event/experience matches simply to fill three slots.
  const best = candidates[0];
  if (best?.entityType === "collection" && best.sourceReference.startsWith("portfolio-docs/")) return [best];
  return candidates.filter((record, i) => candidates.findIndex(item => item.entityId === record.entityId) === i &&
    (scores.get(record.id) ?? 0) >= (scores.get(best.id) ?? 0) * .65).slice(0, 3);
}

const fieldPriority: Readonly<Record<string, readonly string[]>> = {
  architecture: ["architecture"],
  implementation: ["implementation", "architecture", "workflow"],
  validation: ["validation"],
  limitations: ["limitations"],
  workflow: ["workflow", "implementation"],
  decisions: ["decisions", "workflow", "implementation"],
  contribution: ["contribution", "origin"],
  origin: ["origin", "background"],
  background: ["background", "origin"],
  milestones: ["milestones"],
};

const requestedDetails = [
  [/\b(?:database schema|tables?|columns?|indexes?|migrations?)\b/, /\b(?:schema|tables?|columns?|indexes?|migrations?)\b/],
  [/\b(?:database|persists?|storage)\b/, /\b(?:storage|persists?|database|sqlite|mongodb|supabase|postgresql|sheets?|indexeddb)\b/],
  [/\b(?:kubernetes|k8s)\b/, /\b(?:kubernetes|k8s)\b/],
  [/\b(?:authentication|authorization|permissions?)\b/, /\b(?:authentication|authorization|permissions?|sign in|session cookies?|access control|authority)\b/],
] as const;

function weightedMatch(query: readonly string[], label: string, excerpt: string) {
  const labelWords = new Set(words(label));
  const excerptWords = new Set(words(excerpt));
  return query.reduce((total, word) => total + (labelWords.has(word) ? 3 : 0) + (excerptWords.has(word) ? 1 : 0), 0);
}

export function selectDetail(entity: AssistantEntity, question: string, compare = false) {
  if (entity.kind === "project" && (question.match(unknownTechnology) ?? []).some(term =>
    !entity.evidence.some(record => (" " + normalizeRetrievalText(record.approvedExcerpt) + " ").includes(" " + term + " ")))) return [];
  const compareArchitecture = compare && (explicitArchitecture.test(question) || oversight.test(question));
  const detail = compareArchitecture ? undefined : requestedDetails.find(([pattern]) => pattern.test(question))?.[1];
  const records = entity.evidence.filter(record => isPublicEvidence(record) && !record.id.endsWith(":summary") &&
    (!detail || detail.test(normalizeRetrievalText(record.approvedExcerpt))));
  const entityWords = new Set(words([entity.title, entity.slug, ...entity.aliases].join(" ")));
  const query = words(question).filter(word => !entityWords.has(word));
  const topic = compareArchitecture ? "architecture" : projectTopic(question);
  const scores = lexicalScores(query, entity.id);
  const detailed = /\b(?:in detail|detailed|step by step|all steps|full workflow|show the steps|deep dive|comprehensive|go deeper|more details|tell me more|more about|(?:show|give|provide)(?: me)? (?:its|the) details|everything about|all about|full overview|complete overview|full breakdown)\b/.test(question);
  const steps = detailed && topic === "workflow" && records.find(record => record.id.endsWith(":published-workflow"));
  if (steps) return [steps];
  const rank = (record: (typeof records)[number]) => {
    const id = record.section ?? "";
    const score = weightedMatch(query, record.knowledgeCategory ?? "", record.approvedExcerpt) +
      Math.min(5, (scores.get(record.id) ?? 0) / 4);
    if (entity.kind !== "project") return score;
    const priorities = fieldPriority[topic ?? (compare ? "architecture" : "")] ?? [];
    const placement = priorities.indexOf(id);
    return score + (placement < 0 ? 0 : 30 - placement * 3);
  };
  const sorted = records.map(record => ({ record, score: rank(record) })).sort((a, b) => b.score - a.score);
  if (entity.kind === "project" && topic && ["validation", "contribution", "milestones", "limitations"].includes(topic) &&
      !records.some(record => fieldPriority[topic].some(key => record.id.endsWith(":" + key)))) return [];
  const meaningful = sorted.filter(entry => entry.score >= 2);
  if (entity.kind !== "project") return meaningful.slice(0, 2).map(({ record }) => record);
  if (topic === "architecture" || (compare && !topic && isBroadComparison(question))) {
    // Asking about a named algorithm is not the same as requesting the general
    // architecture. Require that algorithm or a specific query term in the body.
    const specificAlgorithm = /\balgorithms?\b/.test(question) && !explicitArchitecture.test(question);
    const focus = query.filter(word => !/^(?:algorithm|algorithms|work|works|cost|repair|project|does|much|using|used)$/.test(word));
    return sorted.filter(entry => entry.record.section === "architecture" &&
      (!specificAlgorithm || !focus.length || words(entry.record.approvedExcerpt).some(word => focus.includes(word))))
      .slice(0, detailed && !compare ? 4 : 1).map(({ record }) => record);
  }
  if (!topic && detailed && !compare) {
    return records.filter(record => record.canonicalSourceReference);
  }
  if (!topic && !questions.technical.test(question)) {
    // Named-record questions need not contain one of the predefined chapter
    // keywords. Rank specific terms against the approved body text, requiring
    // a rare term or multiple matching terms rather than generic wording.
    const focus = query.filter(word => !/^(?:tell|describe|explain|please|more|details?|give|show|project|work|help|know|information|support|supports|feature|features|like|about)$/.test(word));
    const { postings, count } = lexicalIndex!;
    const focused = meaningful.filter(({ record }) => {
      const matched = words(record.approvedExcerpt).filter(word => focus.includes(word));
      return matched.length >= 2 || matched.some(word => (postings.get(word)?.length ?? count) <= count * .02);
    });
    return focused.slice(0, 2).map(({ record }) => record);
  }
  const relevant = topic && fieldPriority[topic]
    ? meaningful.filter(({ record }) => fieldPriority[topic].includes(record.section ?? "") ||
      weightedMatch(query, "", record.approvedExcerpt) >= 2)
    : meaningful;
  const primary = relevant[0]?.record;
  if (topic === "workflow" && primary && !detail && !compare && !/\b(?:workflow steps?|step by step)\b/.test(question)) {
    // A system boundary complements implicitly phrased questions about this workflow.
    const architecture = records.find(record => record.id.endsWith(":architecture"));
    if (architecture && architecture !== primary) return [primary, architecture];
  }
  return relevant.slice(0, detailed && !compare ? 4 : 2).map(({ record }) => record);
}

export function publishedTopicAnswer(question: string) {
  const has = (value: string) => (" " + question + " ").includes(" " + normalizeRetrievalText(value) + " ");
  const queriedTerms = words(question).filter(word => !/^(?:certifications?|certificate|credential|badge|listed|publication|write|writing|article|papers?)$/.test(word));
  const strongest = <T>(items: readonly T[], field: (value: T) => string, minimum = 6) =>
    items.map(item => ({ item, score: weightedMatch(queriedTerms, field(item), "") }))
      .filter(value => value.score >= minimum).sort((a, b) => b.score - a.score).slice(0, 3).map(value => value.item);

  const publication = portfolioKnowledge.publications.find(item => has(item.title));
  if (publication || /\b(?:papers?|publications?|articles?|writing|written|write|published about)\b/.test(question)) {
    const matches = publication ? [publication] : strongest(portfolioKnowledge.publications, item => `${item.title} ${item.summary ?? ""}`, 3);
    if (matches.length) return {
      category: "writing" as const,
      content: matches.map(item => item.title + " (" + item.venue + "). " + (item.summary ?? "")).join(" ") + " Read /writing.",
      evidenceIds: matches.map(item => `collection:writing:${item.id}:summary`),
    };
  }
  if (/\b(?:certifications?|credentials?|badges?|certified|certificates?|courses?)\b/.test(question)) {
    const matches = strongest(portfolioKnowledge.certifications, item => item.title + " " + item.issuer, 3);
    if (matches.length) return {
      category: "certifications" as const,
      content: matches.map(item => item.title + " (" + item.issuer + ", " + item.kind + "). " + item.topic).join(" ") + " See /#certifications.",
    };
  }
  if (/\b(?:skills?|used|uses|using|technologies)\b/.test(question)) {
    const matches = portfolioKnowledge.skills.filter(item => item.tools.some(tool => normalizeRetrievalText(tool).length > 2 && has(tool)));
    if (matches.length) return {
      category: "skills" as const,
      content: matches.slice(0, 3).map(item => item.kind + " · " + item.title + " (" + item.tools.filter(has).join(", ") + "). " + item.summary +
        " Evidence: " + item.links.map(([label, route]) => label + " " + route).join(", ") + ".").join(" "),
    };
  }
}

// Curated examples identify the chapter that demonstrates each capability.
// Titles and factual claims still come from the same reviewed records.
const capabilities = [
  { match: /\b(?:security test\w*|test\w* (?:for )?(?:security|authorization))\b/, examples: ["loadguard-3d:validation", "secure-inbox-ai-agent:validation"] },
  { match: /\b(?:credentials?|api keys?|secret management)\b/, examples: ["buildspec-agent:decisions", "hibernator:decisions"] },
  { match: /\b(?:private (?:data|storage)|auth(?:entication)?|data protection)\b/, examples: ["wishlist:architecture", "kisaan-niti-ai:decisions"] },
  { match: /\b(?:prompt injection|untrusted (?:input|text|emails?))\b/, examples: ["secure-inbox-ai-agent:decisions"], scope: "These controls limit what untrusted input can do. They do not establish immunity to prompt injection." },
  { match: /\b(?:security|authorization|access control|secure coding)\b/, examples: ["loadguard-3d:decisions", "secure-inbox-ai-agent:decisions"] },
  { match: /\b(?:human|oversight|review gates?|approval)\b/, examples: ["secure-inbox-ai-agent:architecture", "secure-inbox-ai-agent:decisions", "loadguard-3d:decisions"] },
  { match: /\b(?:prototypes?|hosted demos?|production readiness)\b/, examples: ["farmer-os:validation", "hemolytics:validation"], scope: "A demonstration does not establish current production operation." },
  { match: /\b(?:workflow automation|automated workflows?)\b/, examples: ["secure-inbox-ai-agent:architecture", "hazlo:architecture", "vishwas-khata:validation"] },
  { match: /\b(?:agriculture|agricultural|farming|farmers?)\b/, examples: ["agroguia-ai:architecture", "kisaan-niti-ai:architecture"] },
  { match: /\b(?:civic|benefits?|government schemes?)\b/, examples: ["schemeseva:architecture"] },
  { match: /\b(?:full stack|apis?|front ?end|back ?end)\b/, examples: ["vishwas-khata:architecture", "buildspec-agent:architecture", "hazlo:architecture"] },
  { match: /\b(?:ai engineering|ai work|ai builder|ai roles?|artificial intelligence)\b/, examples: ["agroguia-ai:architecture", "buildspec-agent:architecture"] },
  { match: /\b(?:software engineering|software developer|software roles?|recruiter|role fit|suitable|hiring|candidacy)\b/, examples: ["agroguia-ai:architecture", "hazlo:architecture"] },
];

export const asksAboutMaturity = (question: string) =>
  /\b(?:maturity|production|regulated|prototypes?|experimental|training|capstone|hosted demos?|deployment(?: guidance| status)?|commercial adoption)\b/.test(question);

export function projectMaturity(project: (typeof portfolioKnowledge.projects)[number]) {
  const status = project.classification.status.map(key => projectTaxonomy.status[key]);
  const origin = project.classification.origin.filter(key => key === "training" || key === "experiment")
    .map(key => projectTaxonomy.origin[key]);
  return " Published classification: " + [...status, ...origin].join(", ") + ".";
}

export function portfolioExamples(question: string) {
  const groups = capabilities.filter(group => group.match.test(question));
  if (!groups.length) return;
  const [primary] = groups;
  const ids = questions.compare.test(question) && groups.length > 1
    ? groups.map(group => group.examples[0]) : primary.examples;
  // For compound questions keep examples that actually demonstrate the requested integration.
  const integration = /\bapis?\b/.test(question);
  const relevant = integration && /\b(?:human|approval|oversight)\b/.test(question)
    ? ids.filter(id => id.startsWith("secure-inbox-ai-agent:"))
    : integration && /\bai\b/.test(question) && ids.includes("buildspec-agent:architecture")
      ? ["buildspec-agent:architecture"] : ids;
  const selected = relevant.slice(0, 3).flatMap(key => {
    const [slug] = key.split(":");
    const entity = findAssistantEntity("project:" + slug);
    const record = entity?.evidence.find(r => r.id === "project:" + key && isPublicEvidence(r));
    if (!record || !entity) return [];
    const project = portfolioKnowledge.projects.find(item => item.slug === slug);
    const maturity = asksAboutMaturity(question) && project ? projectMaturity(project) : "";
    return [{ id: record.id, text: entity.title + " — " + record.approvedExcerpt + maturity + " Source: " + record.publicRoute + "." }];
  });
  if (!selected.length) return;
  const profile = /\b(?:recruiter|role|hiring|candidacy|suitable|engineering position)\b/.test(question);
  const intro = profile ? "Kaushik Yellanki · " + portfolioKnowledge.identity.title + ". Examples of his software work" : "Published examples";
  return {
    category: "projects" as const,
    content: [intro, ...selected.map(row => row.text), primary.scope, asksAboutMaturity(question) && !primary.scope
      ? "A prototype or hosted demonstration does not establish production use or adoption." : undefined].filter(Boolean).join("\n"),
    evidenceIds: selected.map(row => row.id),
  };
}

const technologyTerms = [...new Set(portfolioKnowledge.projects.flatMap(project => project.technologies)
  .map(normalizeRetrievalText).filter(term => term.length > 2 && !["api", "web", "ai", "cli"].includes(term)))];
const unknownTechnology = /\b(?:kubernetes|k8s|redis|cobol|blockchain|solidity|terraform|swift|haskell|rust|kafka|dynamodb|oracle|elixir|scala|graphql|snowflake)\b/g;

function requestedTools(question: string) {
  const terms = technologyTerms.filter(term => (" " + question + " ").includes(" " + term + " "));
  if (/\bvoice (?:interface|input|control)\b/.test(question)) terms.push("web speech api");
  const all = [...new Set([...terms, ...(question.match(unknownTechnology) ?? [])])];
  return all.filter(term => !all.some(other => term !== other && (" " + other + " ").includes(" " + term + " ")));
}

export function technologyProjects(question: string) {
  if (!/\b(?:projects?|use[ds]?|using|built|combine\w*|combining|experience with|implemented|examples?)\b/.test(question)) return;
  if (/\b(?:training|internships?|job simulations?)\b/.test(question) && !/\bprojects?\b/.test(question)) return;
  const terms = requestedTools(question);
  if (!terms.length) return;
  const candidates = portfolioKnowledge.projects.flatMap(project => {
    const matches = project.technologies.filter(tool => terms.includes(normalizeRetrievalText(tool)));
    if (matches.length !== terms.length) return [];
    return [project.title + " — " + matches.join(", ") + ". Read /project/" + project.slug + "."];
  });
  // Some integrations have chapter evidence but no top-level technology tag.
  const evidence = terms.length === 1 ? assistantEntities.flatMap(entry => {
    if (entry.kind !== "project" || candidates.some(row => row.includes(entry.route + "."))) return [];
    const record = entry.evidence.find(item => isPublicEvidence(item) &&
      (" " + normalizeRetrievalText(item.approvedExcerpt) + " ").includes(" " + terms[0] + " "));
    return record ? [{ record, text: entry.title + " — " + record.approvedExcerpt + " Source: " + record.publicRoute + "." }] : [];
  }).slice(0, 2) : [];
  if (candidates.length || evidence.length) return {
    category: "projects" as const,
    content: [...candidates, ...evidence.map(row => row.text)].join("\n"),
    evidenceIds: evidence.map(row => row.record.id),
  };
  if (terms.length > 1 || question.match(unknownTechnology)) {
    return { category: "fallback" as const, content: "That combination is not documented in the published project technology lists. See /projects." };
  }
}
