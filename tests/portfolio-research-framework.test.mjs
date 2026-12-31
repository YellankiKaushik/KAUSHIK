import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const development = "portfolio-docs/development";
const framework = `${development}/PORTFOLIO_RESEARCH_FRAMEWORK.md`;
const entryPoints = [
  "AGENTS.md",
  "README.md",
  "portfolio-docs/README.md",
  `${development}/README.md`,
  `${development}/AI_HANDOFF.md`,
  `${development}/AI_TASK_TEMPLATES.md`,
  `${development}/CONTENT_UPDATE_PLAYBOOK.md`,
];
const templates = [
  "PROJECT_RESEARCH.md",
  "EVENT_RESEARCH.md",
  "CONTENT_INTAKE.md",
  "EVIDENCE_AND_CLAIMS.md",
  "RESEARCH_PUBLICATION_CHECKLIST.md",
].map(name => `${development}/templates/${name}`);

const projectSections = `Project Identity and Metadata
Executive Summary
Origin and Motivation
Problem Statement
Target Audience and Use Cases
Research and Problem Discovery
Objectives and Requirements
Proposed Solution
System Architecture
Technology Stack and Selection Rationale
Application Workflow and Data Flow
Features and Functionality
Personal Ownership and Contributions
Engineering Decisions and Trade-offs
Technical Challenges
Problem-Solving Approaches
Security and Reliability
Testing and Validation
Deployment and Operational Status
Results and Measurable Outcomes
Limitations
Technical and Professional Learnings
Future Improvements
Supporting Evidence and Links
Media Assets
Presentation Requirements
Verification Status and Unresolved Information`.split("\n");

const eventSections = `Event Identity and Metadata
Executive Summary
Event Background
Organizers, Communities and Partners
Event Objectives and Themes
Venue, Format and Participation Context
Agenda, Sessions and Activities
Speakers and Technical Contributors
My Motivation for Attending
My Participation and Experience
Technologies and Technical Concepts
Technical Discussions and Demonstrations
Workshops and Hands-on Learning
Professional Networking and Interactions
My Individual Contributions
Technical Learnings
Professional Learnings
Personal Reflections
Practical Applications and Subsequent Work
Outcomes and Recognition
Related Publications and Professional Writing
Supporting Evidence
Media Assets
Portfolio Presentation Requirements
Verification Status and Unresolved Information`.split("\n");

async function localLinkPaths(file) {
  const absolute = resolve(root, file);
  const markdown = await readFile(absolute, "utf8");
  const paths = [...markdown.matchAll(/\]\(([^)\s]+)\)/g)]
    .map(([, target]) => target.split("#")[0])
    .filter(path => path && !path.startsWith("/") && !/^[a-z]+:/i.test(path));
  return paths.map(path => resolve(dirname(absolute), decodeURIComponent(path)));
}

test("portfolio research framework is reachable from its entry points and links to each template", async () => {
  for (const file of entryPoints) {
    const paths = await localLinkPaths(file);
    assert.ok(paths.includes(resolve(root, framework)), `${file} must link to ${framework}`);
  }
  const paths = await localLinkPaths(framework);
  for (const file of templates) {
    assert.ok(paths.includes(resolve(root, file)), `${framework} must link to ${file}`);
  }
});

test("portfolio research framework and template relative file links resolve", async () => {
  for (const file of [framework, ...templates]) {
    for (const target of await localLinkPaths(file)) {
      await assert.doesNotReject(stat(target), `${file} links to missing ${target}`);
    }
  }
});

for (const [file, sections] of [[templates[0], projectSections], [templates[1], eventSections]]) {
  test(`${file} preserves all ${sections.length} required research sections in order`, async () => {
    const markdown = await readFile(resolve(root, file), "utf8");
    const headings = [...markdown.matchAll(/^## ([^\r\n]+)\r?$/gm)].map(([, heading]) => heading);
    const expected = sections.map((section, index) => `${String(index + 1).padStart(2, "0")}. ${section}`);
    assert.deepEqual(headings, expected);
  });
}
