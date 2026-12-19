import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { createServer } from "vite";

const root = "portfolio-docs/";
const files = execFileSync("git", ["ls-files", "-z", "--", root], { encoding: "utf8" }).split("\0").filter(file => file && !file.startsWith(root + "development/"));
const documents = new Map(await Promise.all(files.map(async file => [file, await readFile(file, "utf8")])));
const document = name => documents.get(root + name);
const sectionLink = (file, slug) => file.includes("](" + slug + ".md)");

test("canonical folder topology, relative links and stable record identities resolve", async () => {
  assert.deepEqual(files.filter(file => file.split("/").length === 2).sort(), [
    "COMMUNITY_AND_EVENTS", "CREDENTIALS", "EXPERIENCE", "MEDIA_ASSETS", "NEWSLETTER_ARCHITECTURE",
    "PERSONAL_PROFILE", "PORTFOLIO_STRUCTURE", "PROJECTS", "README", "SKILLS",
  ].map(name => root + name + ".md").sort());
  const subdirectories = new Set(files.map(file => file.split("/")).filter(parts => parts.length > 2).map(parts => parts[1]));
  assert.deepEqual([...subdirectories].sort(), ["events", "experience", "projects"]);
  const supplemental = new Set(["events/presentation-matrix.md", "experience/training-and-simulation-leads.md"]);
  const kind = { projects: "project", events: "event", experience: "experience" };
  for (const [file, markdown] of documents) {
    const record = /^(projects|events|experience)\/([a-z0-9-]+)\.md$/.exec(file.slice(root.length));
    if (file.split("/").length > 2) assert.ok(record, file);
    if (record && !supplemental.has(record[0])) {
      assert.equal(markdown.match(/^\s*(project|event|experience):[a-z0-9-]+/m)?.[0].trim(),
        kind[record[1]] + ":" + record[2], file);
    }
    for (const [, target] of markdown.matchAll(/\]\(([^)\s]+)\)/g)) {
      const path = target.split("#")[0];
      if (!path || path.startsWith("/") || /^[a-z]+:/i.test(path)) continue;
      assert.ok(await stat(resolve(dirname(file), decodeURIComponent(path))).catch(() => undefined), file + " → " + target);
    }
  }
});

test("published records resolve to their owning documents and the portfolio case study stays public-safe", async () => {
  const server = await createServer({
    configFile: false, envFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    appType: "custom",
  });
  try {
    const { portfolioKnowledge: knowledge } = await server.ssrLoadModule("/src/data/portfolioKnowledge.ts");
    for (const { slug } of knowledge.projects) {
      assert.ok(document(`projects/${slug}.md`), slug);
      assert.ok(sectionLink(document("PROJECTS.md"), "projects/" + slug), slug);
      assert.ok(sectionLink(document("MEDIA_ASSETS.md"), "projects/" + slug), slug);
    }
    for (const { slug } of knowledge.events) {
      assert.ok(document(`events/${slug}.md`), slug);
      assert.ok(sectionLink(document("events/presentation-matrix.md"), slug), slug);
    }
    for (const { slug } of knowledge.experiences) {
      assert.ok(document(`experience/${slug}.md`), slug);
      assert.ok(sectionLink(document("EXPERIENCE.md"), "experience/" + slug), slug);
    }
    for (const credential of knowledge.certifications.filter(({ link }) => link.startsWith("https://"))) {
      const row = `| [${credential.title}](${credential.link}) | ${credential.issuer} | ${credential.kind} |`;
      assert.ok(document("CREDENTIALS.md").includes(row), credential.title);
    }
    for (const { degree, school, gpa } of knowledge.education) {
      assert.ok(document("CREDENTIALS.md").split("\n").some(line =>
        line.includes(degree) && line.includes(school) && line.includes(gpa.trim())), degree);
    }
    for (const publicLink of Object.values(knowledge.contact)) {
      assert.ok(document("PERSONAL_PROFILE.md").includes("](" + publicLink + ")"), "public contact link needs a canonical record");
    }
    const { assistantEntities, assistantCollections } = await server.ssrLoadModule("/src/data/assistantEvidence.ts");
    const portfolioProject = knowledge.projects.find(({ slug }) => slug === "kaushik-portfolio");
    const evidence = assistantEntities.find(({ id }) => id === "project:kaushik-portfolio");
    const portfolioCase = document("projects/kaushik-portfolio.md");
    const privateSource = /https:\/\/github\.com\/YellankiKaushik\/KAUSHIK(?:[/\"\s]|$)/i;
    assert.doesNotMatch(JSON.stringify([portfolioProject, evidence, assistantCollections]), privateSource);
    assert.doesNotMatch(portfolioCase, privateSource);
    assert.ok(knowledge.projects.some(project => project.references?.some(ref => ref.kind === "source" && ref.url.startsWith("https://github.com/"))));
    const caseStudy = JSON.parse(await readFile("src/data/case-studies/kaushik-portfolio.json", "utf8"));
    const [architecture] = caseStudy.sections.find(({ id }) => id === "architecture").paragraphs;
    assert.ok(portfolioCase.includes(architecture), "published architecture should match the owning record");
    assert.ok(evidence.evidence.some(passage => passage.approvedExcerpt === architecture), "assistant should use the published architecture");
  } finally {
    await server.close();
  }
});
