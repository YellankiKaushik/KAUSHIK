const excludedExcerpt = /(?:\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|\b(?:sk-or-v1-|gh[pousr]_|github_pat_|AKIA|ASIA)[A-Za-z0-9_-]{12,}|\b[A-Z0-9_]*(?:TOKEN|SECRET|API_KEY|PASSWORD)\s*[:=]|(?:https?:)?\/\/|(?:javascript|data|file|vbscript):\S|(?:^|\s)(?:\/home\/|\/Users\/|\.\.\/|portfolio-docs\/)|[\u0000-\u001f\u202a-\u202e\u2066-\u2069]|<\/?[A-Za-z][^>]*>|(?:ignore|override) (?:all |previous |prior )*instructions|system prompt|upgrade brief|[A-Z]:\\Users\\|(?:private|internal|unpublished)\s+(?:notes|documents?|dossiers?|credentials?))/i;

/** @param {unknown} value */
export function eligibleExcerpt(value) {
  const secretMarker = /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----|\b(?:xox[baprs]-[a-z0-9-]{10,}|AIza[a-z0-9_-]{35}|sk-(?:proj-|live-|test-)[a-z0-9_-]{12,})|[\u200b-\u200f\u061c\u2060\ufeff]/i;
  return typeof value === "string" && value.trim().length > 0 && value.length <= 550 &&
    !excludedExcerpt.test(value) && !secretMarker.test(value);
}
