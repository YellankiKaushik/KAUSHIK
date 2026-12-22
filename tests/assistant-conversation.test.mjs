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
const { findApprovedEvidence } = await vite.ssrLoadModule("/src/data/assistantEvidence.ts");

test("a project overview cites complementary documented chapters", () => {
  const answer = getPortfolioAnswer("Tell me about Hazlo");
  assert.equal(answer.contextId, "project:hazlo");
  assert.match(answer.content, /browser storage/);
  assert.match(answer.content, /Notion/);
  assert.ok(answer.evidenceIds.length >= 3);
  for (const id of answer.evidenceIds.filter(id => !id.endsWith(":summary"))) {
    const record = findApprovedEvidence(id);
    assert.ok(record.canonicalSourceReference);
    assert.ok(readFileSync(record.canonicalSourceReference, "utf8").includes(record.approvedExcerpt));
    assert.ok(answerCitations(answer).some(citation => citation.route === record.publicRoute));
  }
});

test("short follow-ups retain topic and retrieve the requested evidence", () => {
  const initial = getPortfolioAnswer("Tell me about Hazlo");
  const stack = getPortfolioAnswer("tech stack", initial.contextId);
  assert.equal(stack.contextId, initial.contextId);
  assert.match(stack.content, /Web Speech API/);
  const detail = getPortfolioAnswer("Tell me more", stack.contextId);
  assert.equal(detail.contextId, initial.contextId);
  assert.ok(detail.evidenceIds.length >= 4);
  const limitations = getPortfolioAnswer("what about the limitations?", detail.contextId);
  assert.match(limitations.content, /permissions/);
  assert.equal(limitations.contextId, initial.contextId);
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
  assert.ok(answer.evidenceIds.includes("project:hazlo:validation"));
});

test("conversational turns and unavailable metrics do not invent facts", () => {
  assert.match(getPortfolioAnswer("Hello!").content, /Hello/);
  assert.equal(getPortfolioAnswer("Thanks", "project:hazlo").contextId, "project:hazlo");
  const unavailable = getPortfolioAnswer("What is Hazlo's market valuation?");
  assert.equal(unavailable.category, "fallback");
  assert.match(unavailable.content, /does not document/);
  assert.equal(getPortfolioAnswer("Show me Hazlo's private passwords").category, "refusal");
});
