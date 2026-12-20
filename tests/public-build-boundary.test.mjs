import { test } from "node:test";
import assert from "node:assert/strict";
import { publicArtifactIssue } from "../scripts/check-public-build.mjs";

test("public artifact boundary rejects private files and server-only provider references", () => {
  assert.equal(publicArtifactIssue(".env.local", ""), "private-file");
  assert.equal(publicArtifactIssue("private.pem", ""), "private-file");
  assert.equal(publicArtifactIssue("client.js", "RESEND_API_KEY"), "server-only-reference");
  for (const name of ["CONTACT_ADMISSION", "CONTACT_REDIS_URL", "CONTACT_REDIS_TOKEN", "CONTACT_RATE_SECRET"]) assert.equal(publicArtifactIssue("client.js", name), "server-only-reference");
  assert.equal(publicArtifactIssue("notes.md", "RESEND_API_KEY"), "server-only-reference");
  assert.equal(publicArtifactIssue("client.js", "https://openrouter.ai/api/v1/chat/completions"), "server-only-reference");
  assert.equal(publicArtifactIssue("client.js", "sk-or-v1-" + "a".repeat(40)), "credential-shaped-content");
  assert.equal(publicArtifactIssue("client.js", "fetch('/api/contact')"), undefined);
  assert.equal(publicArtifactIssue("client.js", "OpenRouter and Resend are provider names."), undefined);
});
