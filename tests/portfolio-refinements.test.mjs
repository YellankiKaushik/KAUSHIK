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
let RouteErrorBoundary;
let projectCatalog;
let caseStudyLoaders;
let buildDiscovery;
let projects;
let experiences;
let challenges;
let getPortfolioAnswer;
let skillEvidence;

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
  // Keep both SSR fixtures separate from the assistant tests and the normal Vite cache.
  cacheDir: plugins.length ? "node_modules/.vite-newsletter-fixture" : "node_modules/.vite-portfolio-refinements",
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
  ({ default: RouteErrorBoundary } = await vite.ssrLoadModule("/src/components/RouteErrorBoundary.tsx"));
  ({ projects } = await vite.ssrLoadModule("/src/data/projects.ts"));
  ({ projectCatalog } = await vite.ssrLoadModule("/src/data/projectCatalog.ts"));
  ({ caseStudyLoaders } = await vite.ssrLoadModule("/src/data/projectCaseStudies.ts"));
  ({ buildDiscovery } = await vite.ssrLoadModule("/src/utils/projectDiscovery.ts"));
  ({ experiences } = await vite.ssrLoadModule("/src/data/experiences.ts"));
  ({ challenges } = await vite.ssrLoadModule("/src/data/challenges.ts"));
  ({ getPortfolioAnswer } = await vite.ssrLoadModule("/src/utils/portfolioChatbotEngine.ts"));
  ({ skillEvidence } = await vite.ssrLoadModule("/src/data/skillEvidence.ts"));
});

test("route recovery boundary preserves healthy content and resets failures only on route change", () => {
  const props = { children: "healthy route", fallback: "recoverable state", resetKey: "/projects" };
  const boundary = new RouteErrorBoundary(props);
  assert.equal(boundary.render(), props.children);
  boundary.state = { ...boundary.state, ...RouteErrorBoundary.getDerivedStateFromError() };
  assert.equal(boundary.render(), props.fallback);
  assert.equal(RouteErrorBoundary.getDerivedStateFromProps(props, boundary.state), null);
  boundary.state = { ...boundary.state, ...RouteErrorBoundary.getDerivedStateFromProps({ ...props, resetKey: "/writing" }, boundary.state) };
  assert.equal(boundary.render(), props.children);
});

test("featured project cards surface approved status without inventing an unspecified status", async () => {
  const { default: ProjectCard } = await vite.ssrLoadModule("/src/components/ProjectCard.tsx");
  for (const [slug, status] of [["agroguia-ai", "Prototype"], ["youtube-review", "Historical"], ["hazlo", null]]) {
    const project = projectCatalog.find(item => item.slug === slug);
    const html = renderToStaticMarkup(createElement(StaticRouter, { location: "/" }, createElement(ProjectCard, { project })));
    const context = html.match(/class="project-context">([^<]+)</)?.[1];
    assert.ok(context);
    if (status) assert.ok(context.includes(status), slug);
    else assert.doesNotMatch(context, /Status unspecified|Prototype|Completed release/);
  }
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
  assert.deepEqual([...skills.matchAll(/<h3 class="professional-heading">([^<]+)<\/h3>/g)].map(match => match[1]),
    ["Languages", "AI &amp; Machine Learning", "Web Development", "Backend / APIs", "Data &amp; Visualization",
      "Tools &amp; Development Workflow", "Deployment &amp; Platforms", "Product / Builder Skills", "Professional Skills"]);
  assert.equal((skills.match(/<li>/g) ?? []).length, 71);
  assert.equal((skills.match(/<li>Streamlit<\/li>/g) ?? []).length, 2);
  for (const pill of ["Agent Workflows", "Structured Outputs", "Ollama", "WebMCP", "Playwright", "GitHub Actions"]) {
    assert.ok(skills.includes(`<li>${pill}</li>`), pill);
  }
  assert.doesNotMatch(skills, /skill-evidence-links|<li>pgvector<\/li>/);
  assert.equal((home.match(/class="record-card education-card/g) ?? []).length, 3);
  assert.equal((home.match(/aria-label="Show certifications page [1-4]"/g) ?? []).length, 4);
  const accomplishments = home.match(/<section id="achievements"[\s\S]*?<\/section>/)[0];
  const [featured, additional] = accomplishments.split('<details class="achievement-more">');
  assert.equal((featured.match(/class="record-card achievement-card/g) ?? []).length, 4);
  assert.equal((additional.match(/class="record-card achievement-card/g) ?? []).length, 6);
  assert.match(additional, /closed without merging/);
  assert.doesNotMatch(accomplishments, /Top (5|10|50)|1M1B/);
  const relatedRoutes = [...accomplishments.matchAll(/href="\/KAUSHIK\/(project|experience|event)\/([^"]+)"/g)];
  assert.equal(relatedRoutes.length, 10);
  for (const [, kind, slug] of relatedRoutes) {
    const detail = await renderRoute("/" + kind + "/" + slug);
    assert.doesNotMatch(detail, />[^<]*(?:not found|Page unavailable)<\/h1>/i);
  }
  assert.doesNotMatch(home, /id="writing"|class="publication-card"/);
  assert.match(home, /href="\/KAUSHIK\/writing"[^>]*>Read my technical writing/);
  assert.match(home, /id="achievements"[\s\S]+<footer class="site-footer">[\s\S]+id="contact"[^>]*class="footer-contact footer-contact-expanded"/);
});

test("public routes share one footer and retain the appropriate contact invitation on both bases", async () => {
  const routes = [
    ["/", "full"], ["/projects", null], ["/project/carbon-iq", "compact"],
    ["/events", null], ["/event/codex-meetup-hyderabad-2026", "compact"],
    ["/experience", "compact"], ["/experience/uptoskills-ai-research", "compact"],
    ["/experience/challenge-participation", "compact"], ["/challenges/promptwars-virtual-3", "compact"],
    ["/writing", null], ["/newsletter", null],
  ];
  const profiles = ["https://github.com/YellankiKaushik", "https://www.linkedin.com/in/yellankikaushik/",
    "https://medium.com/@kaushikyellanki", "https://dev.to/kaushikyellanki"];
  for (const basename of ["/", "/KAUSHIK/"]) {
    for (const [route, contact] of routes) {
      const html = await renderRoute(route, PortfolioPages, basename);
      const [body, footer, extra] = html.split('<footer class="site-footer">');
      assert.ok(footer && extra === undefined, route);
      assert.doesNotMatch(body, /id="contact"/);
      assert.equal((footer.match(/id="contact"/g) ?? []).length, Number(Boolean(contact)), route);
      assert.equal((footer.match(/mailto:kaushikyellanki@gmail\.com/g) ?? []).length, Number(Boolean(contact)), route);
      assert.equal(footer.includes("footer-contact-expanded"), contact === "full", route);
      assert.ok(footer.includes(`href="${basename}#contact"`), route);
      for (const href of profiles) assert.equal(footer.split(`href="${href}"`).length - 1, 1, `${route} ${href}`);
    }
  }
});

test("writing keeps all authored publications and footer destinations on both bases", async () => {
  const { publications } = await vite.ssrLoadModule("/src/data/publications.ts");
  assert.equal(publications.length, 9);
  assert.equal(new Set(publications.map(item => item.id)).size, publications.length);
  for (const basename of ["/", "/KAUSHIK/"]) {
    const writing = await renderRoute("/writing", PortfolioPages, basename);
    const footer = writing.split('<footer class="site-footer">')[1];
    assert.match(writing, /<h1[^>]*>Technical Writing and Reflections<\/h1>/);
    assert.equal((writing.match(/class="publication-card"/g) ?? []).length, publications.length);
    assert.equal((writing.match(/href="https:\/\/www\.linkedin\.com\/posts\/yellankikaushik_[^"]+"/g) ?? []).length, 6);
    assert.doesNotMatch(writing, /href="https:\/\/www\.linkedin\.com\/posts\/hackculture_/);
    for (const item of publications) {
      assert.ok(writing.includes(`id="${item.id}"`));
      assert.ok(writing.includes(`href="${item.href}"`));
      if (item.related) assert.ok(writing.includes(`href="${basename}${item.related.slice(1)}"`));
    }
    assert.match(footer, /<nav[^>]*aria-label="Footer navigation"/);
    for (const path of ["projects", "experience", "#skills", "#achievements", "events", "experience/challenge-participation",
      "writing", "#education", "#certifications", "#contact"]) {
      assert.ok(footer.includes(`href="${basename}${path}"`), `${basename}${path}`);
    }
    assert.ok(footer.includes('href="https://yellankikaushik.github.io/AI-el-bolet-n/"'));
    assert.ok(footer.includes('href="https://medium.com/@kaushikyellanki"'));
  }
});

test("project screenshots are local, attributed and shared by the archive, cases and challenges", async () => {
  const media = projectCatalog.flatMap(project => (project.media ?? []).map(screenshot => [project.slug, screenshot]));
  assert.ok(media.length >= 8);
  assert.equal(new Set(media.map(([, screenshot]) => screenshot.file)).size, media.length);
  for (const [slug, screenshot] of media) {
    assert.match(screenshot.file, /^[\w-]+\/[\w-]+\.(?:jpg|webp)$/);
    assert.ok(screenshot.alt && screenshot.caption && screenshot.width > 0 && screenshot.height > 0, slug);
    const bytes = await readFile(new URL(`../public/projects/${screenshot.file}`, import.meta.url));
    assert.ok(bytes.length > 0 && bytes.length < 150_000, screenshot.file);
  }
  for (const route of ["/projects", "/project/carbon-iq", "/challenges/promptwars-virtual-3"]) {
    const html = await renderRoute(route);
    assert.ok(html.includes('src="/KAUSHIK/projects/carbon-iq/live.webp"'), route);
  }
});

test("retained skill evidence still resolves and the assistant uses the reviewed accomplishments", async () => {
  const links = skillEvidence.flatMap(entry => entry.links);
  assert.equal(links.length, 16);
  for (const [, route] of links) {
    const detail = await renderRoute(route);
    assert.doesNotMatch(detail, />[^<]*(?:not found|Page unavailable)<\/h1>/i, route);
  }
  const answer = getPortfolioAnswer("What are Kaushik's achievements?");
  assert.equal(answer.category, "achievements");
  assert.match(answer.content, /Farmer OS featured/);
  assert.match(answer.content, /\/#achievements/);
  assert.doesNotMatch(answer.content, /1M1B|Top (5|10|50)/);
});

test("the archive maps the complete runtime catalog, and all engineering details render", async () => {
  const archive = await renderRoute("/projects");
  assert.match(archive, /<h1[^>]*>All Projects<\/h1>/);
  assert.match(archive, /href="\/KAUSHIK\/#projects"[^>]*>.*Back to Portfolio/);
  const slugs = projectCatalog.map(project => project.slug);
  assert.equal(new Set(slugs).size, 45);
  assert.deepEqual(Object.keys(caseStudyLoaders).sort(), [...slugs].sort());
  assert.deepEqual(displayedProjects(archive), slugs);
  assert.match(archive, /href="https:\/\/github\.com\/YellankiKaushik\/Similarity-Dating-Platform"/);
  assert.doesNotMatch(archive, /id="contact"/);
  assert.equal(projects.length, 10);
  assert.ok(projects.every(project => slugs.includes(project.slug)));
  for (const project of projectCatalog) {
    const detail = await renderRoute(`/project/${project.slug}`);
    assert.match(detail, /<h2[^>]*>Architecture<\/h2>/, project.slug);
    assert.match(detail, /aria-label="On this page"/, project.slug);
    const contents = detail.match(/<nav[^>]*aria-label="On this page"[\s\S]*?<\/nav>/)?.[0];
    for (const anchor of ["event-context", "related-events", "related-writing", "related-work"]) {
      assert.equal(contents?.includes(`#${anchor}"`), detail.includes(`id="${anchor}"`), `${project.slug}: ${anchor} contents coverage`);
    }
    assert.match(detail, /id="contact"/, project.slug);
    for (const related of project.related ?? []) assert.ok(slugs.includes(related) && related !== project.slug);
    assert.doesNotMatch(detail, /Gym-Membership\.git|\/projects detailed research\/|[A-Z]:\\Users\\|60-70%|about 50%/i);
    if (project.limited) assert.ok(!project.references?.length, project.slug);
  }
});

test("published case study chapters have stable unique anchors and meaningful content", async () => {
  for (const project of projectCatalog) {
    const { sections } = await caseStudyLoaders[project.slug]();
    const ids = sections.map(section => section.id);
    assert.equal(new Set(ids).size, ids.length, project.slug);
    for (const required of ["architecture", "workflow", "implementation", "limitations"]) assert.ok(ids.includes(required), project.slug);
    for (const section of sections) {
      assert.match(section.id, /^[a-z]+(?:-[a-z]+)*$/);
      assert.ok(!["event-context", "related-work"].includes(section.id));
      assert.ok(section.title.trim());
      assert.ok([...(section.paragraphs ?? []), ...(section.items ?? [])].some(value => value.trim()));
      if (section.steps) assert.ok(section.steps.length > 1);
    }
    assert.doesNotMatch(JSON.stringify(sections),
      /projects detailed research|redesign\.local|[A-Z]:\\+Users\\|(?:ghp_|github_pat_|sk-or-v1-)[a-z\d_-]{16,}|BEGIN .*PRIVATE KEY/i);
    for (const { url } of project.references ?? []) assert.equal(new URL(url).protocol, "https:");
    if (project.limited) assert.doesNotMatch(JSON.stringify(sections), /https?:\/\/|@|\breceipt id\b/i, project.slug);
  }
});

test("project discovery combines search with OR within groups and AND across groups", () => {
  const discovery = buildDiscovery(projectCatalog);
  const run = params => discovery.search(new URLSearchParams(params)).projects;
  assert.deepEqual(run("q=++gEmMa-4-e4b++").map(project => project.slug), ["local-ai-side-panel"]);
  assert.ok(run("q=NODE.js").some(project => project.slug === "switchforge"));
  assert.ok(run("q=python3").some(project => project.slug === "ghosttrace-guard"));
  const selected = run("specialty=agents&specialty=analytics&origin=hackathon");
  assert.ok(selected.some(project => project.slug === "loadguard-3d"));
  assert.ok(selected.some(project => project.slug === "carbon-iq"));
  assert.ok(!selected.some(project => project.slug === "kisaan-niti-ai"));
  assert.deepEqual(run("q=CarbonIQ&specialty=agents&origin=hackathon"), []);
  assert.ok(run("technology=ollama").some(project => project.slug === "local-ai-side-panel"));
  assert.deepEqual(run("sort=__proto__&origin=invalid"), projectCatalog);
});

test("project ordering is stable and places unknown chronology last in both directions", () => {
  const discovery = buildDiscovery(projectCatalog);
  const run = sort => discovery.search(new URLSearchParams({ sort })).projects;
  assert.deepEqual(run("featured").slice(0, 6).map(project => project.featured), [1, 2, 3, 4, 5, 6]);
  const known = projectCatalog.filter(project => project.date).length;
  for (const sort of ["oldest", "newest"]) assert.ok(run(sort).slice(known).every(project => !project.date));
  assert.equal(run("oldest")[0].slug, "winequality");
  assert.equal(run("newest")[0].slug, "switchforge");
  assert.deepEqual(run("az"), [...run("za")].reverse());
});

test("project details show the return link for the visitor's collection", async () => {
  const direct = await renderRoute("/project/hazlo");
  assert.match(direct, /href="\/KAUSHIK\/#projects"[^>]*>[^<]*<svg[^>]*>[\s\S]*?<\/svg>Selected work<\/a>/);
  const fromArchive = await renderRoute("/project/hazlo", PortfolioPages, "/KAUSHIK/", { fromProjectArchive: true, archiveSearch: "?q=notion&sort=az" });
  assert.match(fromArchive, /href="\/KAUSHIK\/projects\?q=notion&amp;sort=az"[^>]*>[^<]*<svg[^>]*>[\s\S]*?<\/svg>Back to All Projects<\/a>/);
  const archiveProjectDirect = await renderRoute("/project/loadguard-3d");
  assert.match(archiveProjectDirect, /href="\/KAUSHIK\/projects"[^>]*>[^<]*<svg[^>]*>[\s\S]*?<\/svg>Back to All Projects<\/a>/);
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

test("unavailable demos stay hidden while cleared public source remains available", async () => {
  const home = await renderRoute("/");
  const archive = await renderRoute("/projects");
  const unavailable = projects.filter(project => project.demoUnavailable);
  assert.deepEqual(unavailable.map(project => project.slug), ["ai-crowd-intelligence", "sistemaa-electoral", "gym-membership"]);
  for (const project of unavailable) {
    const detail = await renderRoute(`/project/${project.slug}`);
    const summary = projectCatalog.find(entry => entry.slug === project.slug);
    if (project.live) for (const html of [home, archive, detail]) assert.ok(!html.includes(`href="${project.live}"`));
    assert.ok(!summary.references?.some(reference => reference.kind === "demo"));
    if (summary.limited) assert.equal(project.github, "");
    else assert.ok(detail.includes(`href="${summary.references.find(reference => reference.kind === "source").url}"`));
    if (project.slug === "gym-membership") {
      assert.match(detail, /gym-membership\/live\.webp/);
      assert.match(detail, /No member ID was entered/);
    } else {
      assert.match(detail, /The hosted demo is currently unavailable/);
    }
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
      assert.match(home, /Hackathons, buildathons and technical competitions/);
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

test("the professional journey reaches eight substantive records on both bases", async () => {
  const { experienceDetails } = await vite.ssrLoadModule("/src/data/experiences.ts");
  const { experienceNarratives } = await vite.ssrLoadModule("/src/data/experienceNarratives.ts");
  assert.equal(experienceDetails.length, 8);
  assert.deepEqual(Object.keys(experienceNarratives).sort(), experienceDetails.map(role => role.slug).sort());
  for (const base of ["/", "/KAUSHIK/"]) {
    const overview = await renderRoute("/experience", PortfolioPages, base);
    assert.match(overview, /My professional journey/);
    for (const role of experienceDetails) {
      const path = "/experience/" + role.slug;
      assert.ok(overview.includes('href="' + base.replace(/\/$/, "") + path + '"'), role.slug);
      const detail = await renderRoute(path, PortfolioPages, base);
      for (const chapter of experienceNarratives[role.slug].chapters) {
        assert.ok(detail.includes('id="' + chapter.id + '"'), role.slug);
      }
    }
    const internship = await renderRoute("/experience/uptoskills-ai-research", PortfolioPages, base);
    assert.match(internship, /February–May 2026/);
    assert.match(internship, /about every 15 days/);
    const kaggle = await renderRoute("/experience/kaggle-ai-agents-intensive-2026", PortfolioPages, base);
    assert.match(kaggle, /submitted the final BuildSpec Agent entry/);
    assert.match(kaggle, /event-related badge/);
    assert.doesNotMatch(overview, /completion-certificates|drive\.google\.com/);
  }
});

test("each public competition has its own chapter narrative and preserved project and event wiring", async () => {
  const { competitionJourney } = await vite.ssrLoadModule("/src/data/competitionJourney.ts");
  const { default: narratives } = await vite.ssrLoadModule("/src/data/challengeNarratives.json");
  assert.equal(competitionJourney.length, 24);
  assert.equal(new Set(competitionJourney.map(entry => entry.path)).size, 24);
  assert.equal(new Set(competitionJourney.map(entry => entry.project?.slug)).size, 22);
  assert.deepEqual(Object.keys(narratives).sort(), competitionJourney.map(entry => entry.event.slug).sort());
  const overview = await renderRoute("/experience/challenge-participation");
  for (const { path, event, project } of competitionJourney) {
    assert.ok(overview.includes('href="/KAUSHIK' + path + '"'), event.slug);
    const detail = await renderRoute(path);
    assert.match(detail, /id="problem-and-motivation"/, event.slug);
    assert.match(detail, /id="approach-and-implementation"/, event.slug);
    assert.match(detail, /id="outcome-and-applications"/, event.slug);
    assert.ok(detail.includes('/event/' + event.slug), event.slug);
    assert.ok(detail.includes('/project/' + project.slug), event.slug);
  }
  assert.match((await renderRoute("/challenges/promptwars-virtual-4")), /I did not submit it/);
  assert.match((await renderRoute("/challenges/nasiko-buildathon-hyderabad-2026")), /closed without merging/);
  assert.doesNotMatch(overview, /upgrad-aiverse/);
});

test("public story text uses first person without changing established anchor identifiers", async () => {
  const main = await renderRoute("/");
  assert.match(main, /Technology Events and Community Meetups/);
  assert.doesNotMatch(main, /completion-certificates|drive\.google\.com/);
  const event = await renderRoute("/event/codex-meetup-hyderabad-2026");
  assert.match(event, /id="what-kaushik-took-away"[^>]*>What I took away/);
  for (const project of projectCatalog) {
    const { sections } = await caseStudyLoaders[project.slug]();
    for (const chapter of sections) {
      assert.doesNotMatch([chapter.title, ...(chapter.paragraphs ?? []), ...(chapter.items ?? [])].join(" "),
        /\b(?:the builder|the owner|Kaushik(?:['’]s)? (?:built|developed|wanted|describes|documented))\b/i, project.slug);
    }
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
    assert.ok(newsletter.includes('href="https://yellankikaushik.github.io/AI-el-bolet-n/"'));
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
  assert.ok(paths.includes("/writing"));
  assert.ok(paths.includes("/experience/challenge-participation"));
  for (const challenge of challenges) {
    assert.equal(paths.includes("/challenges/" + challenge.slug), challenge.dataStatus === "verified", challenge.slug);
  }
  assert.equal(new Set(paths).size, paths.length);
  for (const project of projectCatalog) assert.equal(paths.includes(`/project/${project.slug}`), !project.limited, project.slug);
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

test("assistant answers from the public experience, event, project and writing catalogs", () => {
  const answer = question => getPortfolioAnswer(question);
  assert.match(answer("List the projects").content, /45 public case studies/);
  assert.match(answer("Tell me about BuildSpec Agent").content, /\/project\/buildspec-agent/);
  assert.match(answer("What was the UptoSkills internship?").content, /\/experience\/uptoskills-ai-research/);
  assert.match(answer("Tell me about n8n Meetup Hyderabad").content, /Participation unconfirmed/);
  assert.match(answer("What technology events are listed?").content, /34 event records/);
  assert.match(answer("What are his technical skills?").content, /Event exposure/);
  assert.match(answer("Where can I read his writing?").content, /Hemolytics/);
  assert.doesNotMatch(answer("Show the event archive").content, /upgrad|registration receipt/i);
});
