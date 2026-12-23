import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile, realpath, writeFile } from "node:fs/promises";
import { resolve, relative } from "node:path";
import { createServer } from "vite";
import { eligibleExcerpt } from "../src/data/assistantEvidencePolicy.mjs";
import { approvedCanonicalPassages } from "./assistant-canonical.mjs";

const outFile = resolve("src/data/assistantPublishedExcerpts.json");
const server = await createServer({
  configFile: false,
  envFile: false,
  cacheDir: "node_modules/.cache/assistant-evidence-generator",
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
});
function pickText(value) {
  if (eligibleExcerpt(value)) return value.trim();
}

const coverage = { included: 0, duplicate: 0, excluded: 0, missing: [] };
function selectSections(sections) {
  if (!Array.isArray(sections) || !sections.length) throw new Error("Missing published chapters.");
  const seen = new Set(["summary", "legacy-published-status"]);
  const passages = new Set();
  return sections.flatMap(({ id, title, paragraphs = [], items = [], steps = [] }) => {
    const text = [...paragraphs, ...items, ...steps];
    if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id) || seen.has(id) || !pickText(title) ||
        !Array.isArray(text) || !text.length || !text.every(value => typeof value === "string" && value.trim())) {
      throw new Error("Duplicate or malformed published chapter.");
    }
    seen.add(id);
    return text.flatMap((value, position) => {
      const excerpt = pickText(value);
      if (!excerpt) { coverage.excluded++; return []; }
      const normalized = excerpt.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      if (passages.has(normalized)) { coverage.duplicate++; return []; }
      passages.add(normalized);
      coverage.included++;
      const key = position === 0 ? id : id + "~" + createHash("sha256").update(excerpt).digest("hex").slice(0, 16);
      return [[key, title, excerpt]];
    });
  });
}

try {
  const { portfolioKnowledge: knowledge } = await server.ssrLoadModule("/src/data/portfolioKnowledge.ts");
  const root = await realpath("src/data");
  const seen = new Set();
  const read = async (directory, slug) => {
    const key = directory + "/" + slug;
    if (typeof slug !== "string" || !/^[a-z0-9-]+$/.test(slug) || seen.has(key)) {
      throw new Error("Duplicate or invalid published slug.");
    }
    seen.add(key);
    const path = resolve(root, key + ".json");
    if (relative(path, await realpath(path))) throw new Error("Unexpected linked content.");
    return JSON.parse(await readFile(path, "utf8"));
  };
  const indexes = { project: {}, event: {} };
  for (const { slug } of knowledge.projects) {
    const { sections } = await read("case-studies", slug);
    indexes.project[slug] = selectSections(sections);
    if (!indexes.project[slug].some(([id]) => id === "architecture")) {
      throw new Error("Missing allowlisted architecture excerpt for " + slug);
    }
  }
  for (const { slug } of knowledge.events) {
    indexes.event[slug] = selectSections(await read("event-narratives", slug));
  }
  const inventory = execFileSync("git", ["ls-files", "-z", "--", "portfolio-docs"], { encoding: "utf8" })
    .split("\0").filter(path => path.endsWith(".md"));
  const trackedDocs = new Set(inventory);
  const readCanonical = async file => {
    if (!trackedDocs.has(file) || !/^portfolio-docs\/(?:[a-z-]+\/)?[A-Za-z0-9_-]+\.md$/.test(file)) {
      throw new Error("Canonical source is outside the tracked Markdown inventory.");
    }
    const path = resolve(file);
    if (relative(path, await realpath(path))) throw new Error("Unexpected linked canonical document.");
    return (await readFile(path, "utf8")).replace(/\r\n/g, "\n");
  };
  const approvedCanonical = await approvedCanonicalPassages(readCanonical, eligibleExcerpt);
  // Evidence already approved for the public website can also be traced to its
  // owning Markdown record, but only on an exact text match. Never index raw
  // Markdown, development notes, links, media, or unreviewed new paragraphs.
  for (const [kind, records] of Object.entries(indexes)) {
    for (const [slug, rows] of Object.entries(records)) {
      const file = `portfolio-docs/${kind === "project" ? "projects" : "events"}/${slug}.md`;
      const markdown = await readCanonical(file);
      for (const [key, , excerpt] of rows) {
        if (!markdown.includes(excerpt)) {
          throw new Error(`Review canonical evidence for ${kind}:${slug}:${key} in ${file}.`);
        }
      }
    }
  }
  const output = "{\n" + Object.entries(indexes).map(([kind, records]) =>
    "  " + JSON.stringify(kind) + ": {\n" + Object.entries(records).map(([slug, rows]) =>
      "    " + JSON.stringify(slug) + ": " + JSON.stringify(rows),
    ).join(",\n") + "\n  }",
  ).join(",\n") + ",\n  \"canonical\": " + JSON.stringify(approvedCanonical) + "\n}\n";
  if (process.argv.includes("--check")) {
    if ((await readFile(outFile, "utf8")).replace(/\r\n/g, "\n") !== output) throw new Error("Published assistant excerpts need regeneration.");
    // Review changes to the whole visitor index, including non-generated summaries,
    // aliases, dates and relationships, before updating this fingerprint.
    const { assistantEntities, assistantCollections } = await server.ssrLoadModule("/src/data/assistantEvidence.ts");
    const fingerprint = createHash("sha256").update(JSON.stringify([assistantEntities, assistantCollections])).digest("hex");
    if (fingerprint !== "8d77d1b488bd4599594e8e434daf93d92af95dc734a5a09d3c62417257081934") {
      throw new Error("Review changed public evidence before updating the fingerprint: " + fingerprint);
    }
  } else {
    await writeFile(outFile, output);
  }
  if (process.argv.includes("--coverage")) {
    const normalize = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const { assistantEntities, assistantCollections } = await server.ssrLoadModule("/src/data/assistantEvidence.ts");
    const included = [...assistantEntities.flatMap(entry => entry.evidence), ...assistantCollections];
    const canonical = [];
    const unresolved = [];
    const entitiesById = new Map(assistantEntities.map(entry => [entry.id, entry]));
    for (const file of inventory) {
      const markdown = await readCanonical(file);
      const contents = normalize(markdown);
      const corroborated = included.filter(record => record.approvedExcerpt.length >= 48 && contents.includes(normalize(record.approvedExcerpt))).length;
      const promoted = approvedCanonical.filter(item => item.file === file).length;
      canonical.push({ file, corroborated, promoted });
      const record = /^portfolio-docs\/(projects|events|experience)\/([a-z0-9-]+)\.md$/.exec(file);
      if (!record) continue;
      const kind = { projects: "project", events: "event", experience: "experience" }[record[1]];
      const entity = entitiesById.get(`${kind}:${record[2]}`);
      if (!entity) continue;
      const chapters = new Set([...markdown.matchAll(/^###\s+([^\r\n]+)/gm)].map(match => normalize(match[1])));
      for (const passage of entity.evidence) {
        if (chapters.has(normalize(passage.knowledgeCategory ?? "")) && !contents.includes(normalize(passage.approvedExcerpt))) {
          unresolved.push({ file, passage: passage.id, status: "Matched heading with differing or missing text; review wording and claim scope." });
        }
      }
    }
    for (const entry of assistantEntities) {
      if (entry.evidence.length === 1) coverage.missing.push(entry.id);
    }
    console.log(JSON.stringify({ ...coverage, passages: included.length, collectionPassages: assistantCollections.length,
      canonicalDocuments: canonical.length, markdownPassagesIngested: approvedCanonical.length,
      markdownDocumentsIngested: canonical.filter(item => item.promoted).length,
      canonicalExactOverlaps: canonical.reduce((sum, item) => sum + item.corroborated, 0),
      canonical, unresolved, excludedSources: ["Untracked workspace research", "Canonical-only editorial and media material", "Unsupported or disputed outcomes"],
      reconciled: ["KAUSHIK case study Markdown previously described an optional rewrite; current browser answers are local."],
      precedence: "Rendered public records win. Markdown-only or conflicting claims require editorial reconciliation before ingestion." }, null, 2));
  }
  console.log(`Verified ${coverage.included} narrative passages across ${knowledge.projects.length} projects and ${knowledge.events.length} events.`);
} finally {
  await server.close();
}
