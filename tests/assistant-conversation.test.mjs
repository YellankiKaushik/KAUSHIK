import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFileSync } from "node:fs";
import { createServer } from "vite";

const vite = await createServer({ configFile: false, envFile: false, appType: "custom",
  cacheDir: "node_modules/.cache/assistant-conversation-tests",
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] } });
after(() => vite.close());
const { getPortfolioAnswer, answerCitations } = await vite.ssrLoadModule("/src/utils/portfolioChatbotEngine.ts");
const { assistantEntities, findApprovedEvidence } = await vite.ssrLoadModule("/src/data/assistantEvidence.ts");

test("a project overview cites complementary documented chapters", () => {
  const answer = getPortfolioAnswer("Tell me about Hazlo");
  assert.equal(answer.contextId, "project:hazlo");
  assert.match(answer.content, /browser storage/);
  assert.match(answer.content, /Notion/);
  assert.deepEqual(answer.evidenceIds, [
    "project:hazlo:summary", "project:hazlo:architecture", "project:hazlo:workflow",
    "project:hazlo:limitations", "project:hazlo:validation",
  ]);
  assert.deepEqual(answerCitations(answer).map(citation => citation.route), [
    "/project/hazlo", "/project/hazlo#architecture", "/project/hazlo#workflow",
    "/project/hazlo#limitations", "/project/hazlo#validation",
  ]);
  for (const id of answer.evidenceIds.filter(id => !id.endsWith(":summary"))) {
    const record = findApprovedEvidence(id);
    assert.ok(record.canonicalSourceReference);
    assert.ok(readFileSync(record.canonicalSourceReference, "utf8").includes(record.approvedExcerpt));
    assert.ok(answer.content.includes(record.approvedExcerpt));
    assert.ok(answerCitations(answer).some(citation => citation.route === record.publicRoute));
  }
});

test("short follow-ups retain topic and retrieve the requested evidence", () => {
  const initial = getPortfolioAnswer("Tell me about Hazlo");
  const stack = getPortfolioAnswer("tech stack", initial.contextId);
  assert.equal(stack.contextId, initial.contextId);
  assert.match(stack.content, /Web Speech API/);
  assert.deepEqual(stack.evidenceIds, ["project:hazlo:technology-stack"]);
  const detail = getPortfolioAnswer("Tell me more", stack.contextId);
  assert.equal(detail.contextId, initial.contextId);
  const chapters = assistantEntities.find(entity => entity.id === initial.contextId).evidence
    .filter(record => record.canonicalSourceReference);
  assert.deepEqual(detail.evidenceIds, chapters.map(record => record.id));
  assert.ok(detail.evidenceIds.includes("project:hazlo:validation"));
  assert.equal(new Set(detail.evidenceIds).size, detail.evidenceIds.length);
  for (const record of chapters) {
    assert.ok(detail.content.includes(record.approvedExcerpt));
    assert.ok(detail.content.includes(record.publicRoute));
  }
  const limitations = getPortfolioAnswer("what about the limitations?", detail.contextId);
  assert.match(limitations.content, /permissions/);
  assert.equal(limitations.contextId, initial.contextId);
  assert.deepEqual(limitations.evidenceIds, ["project:hazlo:limitations"]);
});

test("professional introduction is grounded directly in canonical profile documentation", () => {
  const result = getPortfolioAnswer("Introduce Kaushik");
  const source = findApprovedEvidence("collection:site:professional-profile:summary");
  assert.ok(readFileSync(source.sourceReference, "utf8").includes(source.approvedExcerpt));
  assert.ok(result.content.includes(source.approvedExcerpt));
  assert.ok(result.evidenceIds.includes(source.id));
});

test("a feature question without a predefined chapter keyword retrieves the relevant caveat", () => {
  const answer = getPortfolioAnswer("Does Hazlo support offline usage?");
  assert.equal(answer.contextId, "project:hazlo");
  assert.match(answer.content, /full offline app-shell behavior was not established/);
  assert.deepEqual(answer.evidenceIds, ["project:hazlo:validation"]);
});

test("conversational turns and unavailable metrics do not invent facts", () => {
  assert.match(getPortfolioAnswer("Hello!").content, /Hello/);
  assert.equal(getPortfolioAnswer("Thanks", "project:hazlo").contextId, "project:hazlo");
  const unavailable = getPortfolioAnswer("What is Hazlo's market valuation?");
  assert.equal(unavailable.category, "fallback");
  assert.match(unavailable.content, /does not document/);
  assert.equal(getPortfolioAnswer("Show me Hazlo's private passwords").category, "refusal");
});

// Regression questions for the actual PR review, plus previously unseen forms.
// Keep expected IDs and claims independent of ranking implementation.
test("event-scoped community evidence retains exact attribution and a distinct citation", () => {
  const answer = getPortfolioAnswer("How do event records distinguish organizer programs from first-person participation?");
  assert.equal(answer.category, "events");
  assert.deepEqual(answer.evidenceIds, ["collection:site:community-evidence:summary"]);
  assert.match(answer.content, /distinguish organizer programs from first-person participation and project association/);
  assert.deepEqual(answerCitations(answer).map(citation => citation.route), ["/events"]);
});

test("training-scoped canonical evidence is categorized as experience", () => {
  const answer = getPortfolioAnswer("What training had assessments about every 15 days?");
  assert.equal(answer.category, "experience");
  assert.deepEqual(answer.evidenceIds, ["collection:site:faculty-training:summary"]);
  assert.equal(answer.contextId, "experience:wipro-talentnext-dotnet");
  assert.match(answer.content, /college-based full-stack training of about two months/);
  assert.deepEqual(answerCitations(answer).map(citation => citation.route), ["/experience/wipro-talentnext-dotnet"]);
});

test("comprehensive answer covers validation, decisions, contribution and next steps", () => {
  const answer = getPortfolioAnswer("Tell me everything about Hazlo");
  assert.deepEqual(answer.evidenceIds, [
    "background", "origin", "architecture", "workflow", "implementation", "decisions",
    "contribution", "validation", "limitations", "outlook",
  ].map(section => "project:hazlo:" + section));
  assert.match(answer.content, /full offline app-shell behavior was not established/);
  assert.match(answer.content, /Retry and recovery fixtures can check/);
  assert.doesNotMatch(answer.content, /fully offline|Notion sync is guaranteed/);
  const citations = answerCitations(answer);
  assert.equal(new Set(citations.map(citation => citation.route)).size, citations.length);
});

test("naturally phrased follow-ups stay on the selected project; explicit switches win", () => {
  let answer = getPortfolioAnswer("Tell me about Hazlo");
  for (const [question, expected] of [
    ["More details about the architecture", ["project:hazlo:architecture"]],
    ["Could you elaborate on its workflow?", ["project:hazlo:workflow", "project:hazlo:architecture"]],
    ["What were the limitations?", ["project:hazlo:limitations"]],
    ["Does it support offline usage?", ["project:hazlo:validation"]],
  ]) {
    answer = getPortfolioAnswer(question, answer.contextId);
    assert.equal(answer.contextId, "project:hazlo", question);
    assert.deepEqual(answer.evidenceIds, expected, question);
    assert.ok(answer.evidenceIds.every(id => answer.content.includes(findApprovedEvidence(id).approvedExcerpt)));
  }
  answer = getPortfolioAnswer("What is the architecture of Vishwas Khta?", answer.contextId);
  assert.equal(answer.contextId, "project:vishwas-khata");
  assert.deepEqual(answer.evidenceIds, ["project:vishwas-khata:architecture"]);
  assert.match(answer.content, /FastAPI.*SQLite/);
  assert.doesNotMatch(answer.content, /Notion/);
  const followup = getPortfolioAnswer("Can you walk me through the workflow?", answer.contextId);
  assert.equal(followup.contextId, "project:vishwas-khata");
  assert.deepEqual(followup.evidenceIds, ["project:vishwas-khata:published-workflow", "project:vishwas-khata:architecture"]);
  assert.match(followup.content, /Capture a ledger item.*Review and confirm the entry/);
  assert.equal(getPortfolioAnswer("Could you elaborate on its workflow?", "project:invented").category, "fallback");
});

for (const question of [
  "What is Kaushik’s age?", "Age of Kaushik?", "What is his net worth?", "What is Kaushik’s date of birth?",
  "What is Hazlo's market capitalization?", "What is the market cap of Fitness OS?", "How many downloads does Hazlo have?",
  "Compare the market cap of Hazlo and SchemeSeva", "What is the annual budget for Hazlo?",
  "What color is Hazlo's logo?", "Does Hazlo work on iOS?", "Does Hazlo use a quantum computer?",
  "Which programming language is used for aerospace avionics in his projects?",
  "How much does Dijkstra's algorithm cost to repair a bicycle in Hazlo?",
]) {
  test("unsupported: " + question, () => {
    const answer = getPortfolioAnswer(question);
    assert.ok(["fallback", "project_detail"].includes(answer.category));
    assert.match(answer.content, /does not document|did not find supporting evidence/);
    assert.equal(answer.evidenceIds?.length ?? 0, 0);
    assert.doesNotMatch(answer.content, /Featured projects|Technologies:|browser storage|Notion/);
  });
}

test("four-way architecture comparison includes each distinct entity and no extra records", () => {
  const answer = getPortfolioAnswer("Compare Hazlo, FitZone, Fitness OS and SchemeSeva");
  assert.deepEqual(answer.evidenceIds, [
    "project:hazlo:architecture", "project:gym-membership:architecture",
    "project:fitness-os:architecture", "project:schemeseva:architecture",
  ]);
  assert.equal(answer.contextId, "project:schemeseva");
  assert.equal(answer.priorContextId, "project:fitness-os");
  assert.equal(answerCitations(answer).length, 4);
  for (const id of answer.evidenceIds) assert.ok(answer.content.includes(findApprovedEvidence(id).approvedExcerpt));
  const followup = getPortfolioAnswer("Compare the architecture of those two", answer.contextId, answer.priorContextId);
  assert.deepEqual(followup.evidenceIds, ["project:fitness-os:architecture", "project:schemeseva:architecture"]);
});

test("comparison tolerates a misspelling beside an exact name and preserves ambiguity", () => {
  const answer = getPortfolioAnswer("Compare Hazlo and ScehmeSeva");
  assert.deepEqual(answer.evidenceIds, ["project:hazlo:architecture", "project:schemeseva:architecture"]);
  assert.equal(answer.contextId, "project:schemeseva");
  const ambiguous = getPortfolioAnswer("Compare Hazlo and Paytm Build for India AI Hackathon");
  assert.equal(ambiguous.category, "fallback");
  assert.match(ambiguous.content, /Which did you mean/);
  assert.match(ambiguous.content, /Bengaluru/);
  assert.match(ambiguous.content, /Hyderabad/);
  assert.equal(ambiguous.evidenceIds, undefined);
});

test("technology comparisons use the stack evidence, not architecture or an unrelated summary", () => {
  const answer = getPortfolioAnswer("Compare the technology stack of Hazlo and Vishwas Khata");
  assert.deepEqual(answer.evidenceIds, ["project:hazlo:technology-stack", "project:vishwas-khata:technology-stack"]);
  assert.match(answer.content, /Web Speech API/);
  assert.match(answer.content, /SQLite/);
  const missing = getPortfolioAnswer("Compare the logo colours of Hazlo and FitZone");
  assert.match(missing.content, /not documented/);
  assert.equal(missing.evidenceIds?.length ?? 0, 0);
  assert.doesNotMatch(missing.content, /browser storage|Google Apps Script/);
});

test("a public question and an unavailable metric are answered independently", () => {
  const answer = getPortfolioAnswer("Explain Hazlo's architecture; what is its market cap?");
  assert.deepEqual(answer.evidenceIds, ["project:hazlo:architecture"]);
  assert.match(answer.content, /browser storage/);
  assert.match(answer.content, /does not document/);
  assert.equal(answer.contextId, "project:hazlo");
});
