import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { createElement } from "react";
import { renderToPipeableStream, renderToStaticMarkup } from "react-dom/server";
import { Writable } from "node:stream";
import * as Router from "react-router-dom";
import { createServer } from "vite";

// The same routing assertions cover the v6 baseline and the v7 migration.
const { StaticRouter } = "StaticRouter" in Router ? Router : await import("react-router-dom/server.mjs");

let vite;
let fixtureVite;
let PortfolioPages;
let archiveProjects;
let projects;
let experiences;
let challenges;
let getPortfolioAnswer;

const publishedFixture = {
  id: "test-edition",
  version: 1,
  slug: "test-edition",
  title: "Test edition",
  topic: "Test topic",
  intro: "Test introduction",
  closing: "Test closing",
  publishedAt: "2026-12-01",
  items: [{
    headline: "Test story",
    summary: "Test summary",
    why: "Test editorial context",
    source: "Test source",
    url: "https://example.com/source",
    published_at: "2026-11-30",
  }],
};

const makeServer = (plugins = [], subscribeUsername = "") => createServer({
  plugins: [{
    // The home route's media initializes browser playback state during rendering.
    name: "test-static-hero-media",
    enforce: "pre",
    load(id) {
      if (id.replaceAll("\\", "/").endsWith("/src/components/HeroMedia.tsx")) return "export default function HeroMedia() { return null; }";
    },
  }, ...plugins],
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
  define: { "import.meta.env.VITE_BUTTONDOWN_USERNAME": JSON.stringify(subscribeUsername) },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

before(async () => {
  vite = await makeServer();
  ({ PortfolioPages } = await vite.ssrLoadModule("/src/App.tsx"));
  ({ archiveProjects, projects } = await vite.ssrLoadModule("/src/data/projects.ts"));
  ({ experiences } = await vite.ssrLoadModule("/src/data/experiences.ts"));
  ({ challenges } = await vite.ssrLoadModule("/src/data/challenges.ts"));
  ({ getPortfolioAnswer } = await vite.ssrLoadModule("/src/utils/portfolioChatbotEngine.ts"));
});

after(async () => {
  await Promise.all([vite?.close(), fixtureVite?.close()]);
});

function renderRoute(path, Pages = PortfolioPages, basename = "/KAUSHIK/", state) {
  const pathname = basename.replace(/\/$/, "") + path;
  const router = createElement(StaticRouter, { location: { pathname, state }, basename }, createElement(Pages));
  return new Promise((resolve, reject) => {
    const chunks = [];
    const destination = new Writable({
      write(chunk, _encoding, done) { chunks.push(chunk); done(); },
    });
    destination.on("finish", () => resolve(Buffer.concat(chunks).toString("utf8").replaceAll("<!-- -->", "")));
    destination.on("error", reject);
    const render = renderToPipeableStream(router, {
      onAllReady: () => render.pipe(destination),
      onError: reject,
    });
  });
}

function displayedProjects(html) {
  return [...html.matchAll(/aria-label="Read case study[^"]*" href="(?:\/KAUSHIK)?\/project\/([^"]+)"/g)].map(match => match[1]);
}

test("Selected Work keeps its six projects in order and links to the archive", async () => {
  const home = await renderRoute("/");
  assert.deepEqual(displayedProjects(home), ["agroguia-ai", "youtube-review", "hazlo", "ai-crowd-intelligence", "sistemaa-electoral", "gym-membership"]);
  assert.match(home, /href="\/KAUSHIK\/projects"[^>]*>Explore More of My Work/);
  assert.match(home, /id="contact"/);
});

test("homepage renders the restored records and the six aligned sibling sections", async () => {
  const home = await renderRoute("/");
  for (const id of ["experience", "skills", "projects", "education", "certifications", "achievements"]) {
    assert.match(home, new RegExp(`<section id="${id}"[^>]*><div class="wrap band">`));
  }
  assert.equal((home.match(/class="record-card experience-card/g) ?? []).length, 5);
  const skills = home.match(/<section id="skills"[\s\S]*?<\/section>/)[0];
  assert.equal((skills.match(/class="skills-category golden-surface/g) ?? []).length, 9);
  assert.equal((skills.match(/<li>/g) ?? []).length, 65);
  assert.equal((skills.match(/<li>Streamlit<\/li>/g) ?? []).length, 2);
  assert.equal((home.match(/class="record-card education-card/g) ?? []).length, 3);
  assert.equal((home.match(/aria-label="Show certifications page [1-4]"/g) ?? []).length, 4);
  assert.equal((home.match(/class="record-card achievement-card/g) ?? []).length, 5);
  assert.match(home, /class="wrap contact-content"/);
});

test("the archive includes the reviewed additions and all ten detail routes still render", async () => {
  const archive = await renderRoute("/projects");
  assert.match(archive, /<h1[^>]*>All Projects<\/h1>/);
  assert.match(archive, /href="\/KAUSHIK\/#projects"[^>]*>.*Back to Portfolio/);
  assert.deepEqual(displayedProjects(archive), ["agroguia-ai", "youtube-review", "hazlo", "ai-crowd-intelligence", "sistemaa-electoral", "gym-membership", "krishi-seva", "psymatch", "vaaniplan", "google-product-analysis"]);
  assert.match(archive, /href="https:\/\/github\.com\/YellankiKaushik\/Similarity-Dating-Platform"/);
  assert.match(archive, /href="https:\/\/public\.tableau\.com\/app\/profile\/yellanki\.kaushik\/viz\/PublicInterestAnalysisofGoogleProducts\/Dashboard2"/);
  assert.equal(archiveProjects.length, 10);
  assert.doesNotMatch(archive, /id="contact"/);
  assert.equal(projects.length, 10);
  for (const project of projects) {
    const detail = await renderRoute(`/project/${project.slug}`);
    assert.match(detail, /The problem/, project.slug);
    assert.match(detail, /id="contact"/, project.slug);
  }
});

test("project details show the return link for the visitor's collection", async () => {
  const direct = await renderRoute("/project/hazlo");
  assert.match(direct, /href="\/KAUSHIK\/#projects"[^>]*>[^<]*<svg[^>]*>[\s\S]*?<\/svg>Selected work<\/a>/);
  const fromArchive = await renderRoute("/project/hazlo", PortfolioPages, "/KAUSHIK/", { fromProjectArchive: true });
  assert.match(fromArchive, /href="\/KAUSHIK\/projects"[^>]*>[^<]*<svg[^>]*>[\s\S]*?<\/svg>Back to All Projects<\/a>/);
});

test("both deployment bases retain all eight homepage anchors and the missing-page return link", async () => {
  for (const base of ["/KAUSHIK/", "/"]) {
    const home = await renderRoute("/", PortfolioPages, base);
    for (const id of ["home", "experience", "skills", "projects", "education", "certifications", "achievements", "contact"]) {
      assert.ok(new RegExp(`<(?:section|footer) id="${id}"[^>]*tabindex="-1"`).test(home), `Focusable anchor ${base}#${id}`);
    }
    const missing = await renderRoute("/missing/page", PortfolioPages, base);
    assert.match(missing, /<h1[^>]*>Page not found<\/h1>/);
    assert.match(missing, new RegExp(`href="${base}"[^>]*>[^<]*Return to portfolio`));
  }
});

test("unavailable project demos leave the original source and case study available", async () => {
  const home = await renderRoute("/");
  const archive = await renderRoute("/projects");
  const unavailable = projects.filter(project => project.demoUnavailable);
  assert.deepEqual(unavailable.map(project => project.slug), ["ai-crowd-intelligence", "sistemaa-electoral", "gym-membership"]);
  for (const project of unavailable) {
    const detail = await renderRoute(`/project/${project.slug}`);
    assert.ok(project.live);
    for (const html of [home, archive, detail]) assert.ok(!html.includes(`href="${project.live}"`));
    assert.ok(detail.includes(`href="${project.github}"`));
    assert.match(detail, /The hosted demo is currently unavailable/);
  }
  const challenge = challenges.find(entry => entry.relatedProjectSlug === "ai-crowd-intelligence");
  const detail = await renderRoute(`/challenges/${challenge.slug}`);
  assert.ok(!detail.includes(`href="${challenge.liveUrl}"`));
  assert.ok(detail.includes(`href="${challenge.githubUrl}"`));
});

test("experience and challenge records link to their maintained detail routes", async () => {
  const home = await renderRoute("/");
  assert.equal(experiences.length, 5);
  for (const experience of experiences) {
    const path = experience.detailRoute ?? `/experience/${experience.slug}`;
    assert.ok(home.includes(`href="/KAUSHIK${path}"`), path);
    const detail = await renderRoute(path);
    assert.equal((detail.match(/<h1\b/g) ?? []).length, 1, path);
    if (experience.linktype === "challenge") {
      assert.match(home, /Hackathons and challenges/);
      assert.match(detail, /Challenges &amp; participation/);
    } else {
      assert.ok(detail.includes(experience.title.replaceAll("&", "&amp;")), path);
    }
  }
  for (const challenge of challenges) {
    const detail = await renderRoute(`/challenges/${challenge.slug}`);
    const title = renderToStaticMarkup(createElement("h1", null, challenge.title)).slice(4, -5);
    assert.ok(detail.includes(title), challenge.slug);
    assert.doesNotMatch(detail, /Challenge not found/);
  }
});

test("the deterministic assistant returns the verified contact address and public project evidence", () => {
  assert.match(getPortfolioAnswer("What is Kaushik's email address?").content, /kaushikyellanki@gmail\.com/);
  assert.match(getPortfolioAnswer("Tell me about PsyMatch").content, /github\.com\/YellankiKaushik\/Similarity-Dating-Platform/);
  assert.match(getPortfolioAnswer("Tell me about the Tableau project").content, /PublicInterestAnalysisofGoogleProducts\/Dashboard2/);
});

test("the newsletter archive and missing-edition routes omit portfolio contact", async () => {
  for (const base of ["/KAUSHIK/", "/"]) {
    const newsletter = await renderRoute("/newsletter", PortfolioPages, base);
    assert.match(newsletter, /<h1[^>]*>Signal Daily<\/h1>/);
    assert.match(newsletter, /Edition archive/);
    assert.doesNotMatch(newsletter, /id="contact"/);
    assert.doesNotMatch(newsletter, /buttondown\.com\/api\/emails/);
    const invalid = await renderRoute("/newsletter/missing-edition", PortfolioPages, base);
    assert.match(invalid, /<h1[^>]*>Edition not found<\/h1>/);
    assert.doesNotMatch(invalid, /id="contact"/);
  }
});

test("a published edition renders its story, context, dates, source and editorial footer", async () => {
  fixtureVite = await makeServer([{
    name: "test-newsletter-catalog",
    enforce: "pre",
    load(id) {
      if (id.replaceAll("\\", "/").endsWith("/src/data/newsletters.json")) return JSON.stringify([publishedFixture]);
    },
  }], "portfolio-test-fixture");
  const { PortfolioPages: FixturePages } = await fixtureVite.ssrLoadModule("/src/App.tsx");
  const archive = await renderRoute("/newsletter", FixturePages);
  assert.match(archive, /Latest edition/);
  assert.match(archive, /href="\/KAUSHIK\/newsletter\/test-edition"[^>]*>Test edition/);
  assert.match(archive, /Search editions/);
  assert.match(archive, /action="https:\/\/buttondown\.com\/api\/emails\/embed-subscribe\/portfolio-test-fixture" method="post"/);
  const edition = await renderRoute("/newsletter/test-edition", FixturePages);
  for (const content of ["Test edition", "Test introduction", "Test story", "Test summary", "Test editorial context", "https://example.com/source", "2026-11-30", "Test closing", "Signal Daily archive"]) {
    assert.ok(edition.includes(content), content);
  }
  assert.doesNotMatch(edition, /id="contact"/);
});

test("the sitemap lists the archive and each public case study", async () => {
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const paths = [...sitemap.matchAll(/<loc>https:\/\/kaaush\.vercel\.app([^<]*)<\/loc>/g)].map(match => match[1]);
  assert.ok(paths.includes("/projects"));
  assert.ok(paths.includes("/experience/challenge-participation"));
  for (const challenge of challenges) {
    assert.equal(paths.includes("/challenges/" + challenge.slug), challenge.dataStatus === "verified", challenge.slug);
  }
  for (const project of archiveProjects) assert.ok(paths.includes(`/project/${project.slug}`), project.slug);
});

test("the existing Pages fallback reconstructs the archive path on direct load", async () => {
  const [fallback, index] = await Promise.all([
    readFile(new URL("../public/404.html", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
  ]);
  const script = (html, marker) => [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(code => code.includes(marker));
  const initial = new URL("https://example.com/KAUSHIK/projects");
  let redirected;
  initial.replace = location => { redirected = new URL(location); };
  runInNewContext(script(fallback, "pathSegmentsToKeep"), { window: { location: initial } });
  assert.equal(redirected.href, "https://example.com/KAUSHIK/?/projects");
  let restored;
  runInNewContext(script(index, "window.history.replaceState"), { window: { location: redirected, history: { replaceState: (_, __, path) => { restored = path; } } } });
  assert.equal(restored, "/KAUSHIK/projects");
  assert.match(await renderRoute("/projects", PortfolioPages, "/"), /All Projects/);
});
