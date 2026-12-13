import { createHash } from "node:crypto";
import { readFile, realpath, writeFile } from "node:fs/promises";
import { resolve, relative } from "node:path";
import { createServer } from "vite";
import { eligibleExcerpt } from "../src/data/assistantEvidencePolicy.mjs";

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

function selectSections(sections, allow, limit) {
  if (!Array.isArray(sections) || !sections.length) throw new Error("Missing published chapters.");
  const seen = new Set(["summary", "legacy-published-status"]);
  return sections.flatMap(({ id, title, paragraphs, items }) => {
    const text = paragraphs ?? items;
    if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id) || seen.has(id) || !pickText(title) ||
        !Array.isArray(text) || !text.length || !text.every(value => typeof value === "string" && value.trim())) {
      throw new Error("Duplicate or malformed published chapter.");
    }
    seen.add(id);
    if (allow && !allow.has(id)) return [];
    const excerpt = pickText(text[0]);
    if (!excerpt) throw new Error("Review unsafe or oversized published excerpt.");
    return [[id, title, excerpt]];
  }).slice(0, limit);
}

const projectSections = new Set([
  "background", "origin", "architecture", "implementation", "workflow",
  "decisions", "validation", "limitations", "contribution", "milestones",
]);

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
    indexes.project[slug] = selectSections(sections, projectSections, 10);
    if (!indexes.project[slug].some(([id]) => id === "architecture")) {
      throw new Error("Missing allowlisted architecture excerpt for " + slug);
    }
  }
  for (const { slug } of knowledge.events) {
    indexes.event[slug] = selectSections(await read("event-narratives", slug), undefined, 4);
  }
  const output = "{\n" + Object.entries(indexes).map(([kind, records]) =>
    "  " + JSON.stringify(kind) + ": {\n" + Object.entries(records).map(([slug, rows]) =>
      "    " + JSON.stringify(slug) + ": " + JSON.stringify(rows),
    ).join(",\n") + "\n  }",
  ).join(",\n") + "\n}\n";
  if (process.argv.includes("--check")) {
    if ((await readFile(outFile, "utf8")).replace(/\r\n/g, "\n") !== output) throw new Error("Published assistant excerpts need regeneration.");
    // Review changes to the whole visitor index, including non-generated summaries,
    // aliases, dates and relationships, before updating this fingerprint.
    const { assistantEntities } = await server.ssrLoadModule("/src/data/assistantEvidence.ts");
    const fingerprint = createHash("sha256").update(JSON.stringify(assistantEntities)).digest("hex");
    if (fingerprint !== "f2f57cef10c8d0b4ffa36052ff28ee8994f09bebd96453daf5d4ff0188f16e5a") {
      throw new Error("Review changed public evidence before updating the fingerprint: " + fingerprint);
    }
  } else {
    await writeFile(outFile, output);
  }
  console.log("Verified published excerpts for " + knowledge.projects.length + " projects and " + knowledge.events.length + " events.");
} finally {
  await server.close();
}
