import type { ChatbotAnswer } from "../utils/portfolioChatbotEngine.js";
import { findApprovedEvidence, isPublicEvidence, type PortfolioEvidence } from "../data/assistantEvidence.js";
export type { PortfolioEvidence } from "../data/assistantEvidence.js";

// A collection may be projected only through a fixed, application-owned excerpt.
// Never use the incoming answer content as provider evidence.
const projectOverview: PortfolioEvidence = Object.freeze({
  id: "collection:projects:summary",
  entityType: "collection",
  entityId: "collection:projects",
  publicRoute: "/projects",
  sourceReference: "src/data/projectCatalog.ts:agroguia-ai",
  approvedExcerpt: "AGROGUIA.AI. " + findApprovedEvidence("project:agroguia-ai:summary")!.approvedExcerpt,
  attribution: "KAUSHIK project catalog",
  datePrecision: "unspecified",
  outcomeType: "as-published",
  classification: "public",
  verification: "approved",
});

export function evidenceForAnswer(answer: ChatbotAnswer): PortfolioEvidence | undefined {
  if (answer.evidenceIds?.length) {
    if (!answer.evidenceIds.every(id => findApprovedEvidence(id))) return;
    return findApprovedEvidence(answer.evidenceIds[0]);
  }
  if (answer.contextId) return findApprovedEvidence(answer.contextId + ":summary");
  if (answer.category === "projects" && answer.content.includes("AGROGUIA.AI")) return projectOverview;
}

export function providerEvidence(evidence: PortfolioEvidence) {
  const canonical = evidence.id === projectOverview.id ? projectOverview : findApprovedEvidence(evidence.id);
  if (!canonical || canonical !== evidence || !isPublicEvidence(canonical)) return;
  return { id: canonical.id, excerpt: canonical.approvedExcerpt };
}

export function selectsEvidence(content: unknown, evidenceId: string): boolean {
  if (typeof content !== "string" || content.length > 400) return false;
  // Match the entire one-field selection contract. This also rejects repeated JSON
  // keys before JSON.parse can silently replace an earlier value.
  if (!/^\s*\{\s*"evidenceIds"\s*:\s*\[\s*"[a-z0-9_:\-~]+"\s*\]\s*\}\s*$/.test(content)) return false;
  const selection = JSON.parse(content) as { evidenceIds: [string] };
  return selection.evidenceIds[0] === evidenceId;
}
