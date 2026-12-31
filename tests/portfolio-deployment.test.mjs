import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createHash } from "node:crypto";

const read = path => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Vercel applies security headers, retires the resume and preserves API and SPA routing", async () => {
  const config = JSON.parse(await read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["portfolio-upgrades-2026"], false);
  for (const key of ["rewrites", "redirects", "headers", "cleanUrls", "trailingSlash"]) {
    assert.equal(config[key], undefined, key);
  }
  const [headers, retired, immutable, filesystem, fallback] = config.routes;
  assert.equal(headers.continue, true);
  const { "Content-Security-Policy": policy, ...existingHeaders } = headers.headers;
  assert.deepEqual(existingHeaders, {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  });
  assert.equal(retired.status, 410);
  assert.match("/resume/Kaushik-Resume.pdf", new RegExp(retired.src));
  assert.equal(immutable.headers["Cache-Control"], "public, max-age=31536000, immutable");
  assert.match("/assets/index-abcdefgh.js", new RegExp(immutable.src));
  assert.doesNotMatch("/media/personal-reel.mp4", new RegExp(immutable.src));
  assert.doesNotMatch("/index.html", new RegExp(immutable.src));
  assert.match(policy, /base-uri 'none'; frame-ancestors 'none'/);
  const connections = policy.split(";").find(directive => directive.trim().startsWith("connect-src")).trim().split(/\s+/);
  assert.ok(connections.includes("https://yellankikaushik.github.io/AI-el-bolet-n/latest.json"));
  assert.ok(!connections.includes("https://yellankikaushik.github.io"));

  assert.doesNotMatch(policy.split(";").find(directive => directive.trim().startsWith("script-src")), /unsafe-inline|unsafe-eval/);
  for (const file of ["index.html", "public/404.html"]) {
    const html = (await read(file)).replace(/\r\n?/g, "\n");
    for (const [, script] of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
      const hash = createHash("sha256").update(script).digest("base64");
      assert.ok(policy.includes(`'sha256-${hash}'`), file);
    }
  }
  assert.equal(filesystem.handle, "filesystem");
  assert.equal(fallback.dest, "/index.html");
  assert.deepEqual(fallback.methods, ["GET", "HEAD"]);
  for (const path of ["/", "/projects", "/project/hazlo", "/newsletter", "/newsletter/missing-edition"]) {
    assert.match(path, new RegExp(fallback.src));
  }
  for (const path of ["/api", "/api/portfolio-chat", "/api/missing", "/assets/index-stale.js"]) {
    assert.doesNotMatch(path, new RegExp(fallback.src));
  }
});

test("GitHub Pages stays manual-only and uses a supported Node runtime", async () => {
  const workflow = await read(".github/workflows/deploy.yml");
  assert.match(workflow, /^on:\r?\n\s+workflow_dispatch:\s*\r?\npermissions:/m);
  assert.match(workflow, /node-version: '24'/);
  assert.match(workflow, /npm ci --no-audit --no-fund/);
  for (const filename of [".github/workflows/deploy.yml", ".github/workflows/newsletter-check.yml"]) {
    const source = await read(filename);
    for (const action of source.matchAll(/uses: [^@\s]+@([^\s]+)/g)) assert.match(action[1], /^[a-f0-9]{40}$/);
  }
});

test("manifest navigation and images stay under each deployment base path", async () => {
  const manifest = JSON.parse(await read("public/site.webmanifest"));
  for (const base of ["/", "/KAUSHIK/"]) {
    const manifestUrl = new URL(`${base}site.webmanifest`, "https://example.test");
    assert.equal(new URL(manifest.start_url, manifestUrl).pathname, base);
    assert.equal(new URL(manifest.scope, manifestUrl).pathname, base);
    for (const icon of manifest.icons) {
      assert.ok(icon.src.startsWith("./"));
      const image = await readFile(new URL(`../public/${icon.src.slice(2)}`, import.meta.url));
      assert.equal(image.subarray(1, 4).toString(), "PNG");
      assert.equal(new URL(icon.src, manifestUrl).pathname, base + icon.src.slice(2));
    }
  }
});

test("the landing page, robots file and sitemap use the canonical production origin", async () => {
  const [html, robots, sitemap] = await Promise.all([read("index.html"), read("public/robots.txt"), read("public/sitemap.xml")]);
  assert.match(html, /rel="canonical" href="https:\/\/kaaush\.vercel\.app\/"/);
  assert.match(html, /property="og:url" content="https:\/\/kaaush\.vercel\.app\/"/);
  assert.match(robots, /Sitemap:\s*https:\/\/kaaush\.vercel\.app\/sitemap\.xml/);
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.ok(urls.length > 10);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => new URL(url).origin === "https://kaaush.vercel.app"));
});

test("all reading routes use the tour-aware metadata hook rather than a direct setter", async () => {
  for (const path of ["src/components/SignalDaily.tsx", "src/pages/EventsArchive.tsx", "src/pages/EventDetail.tsx",
    "src/pages/ExperienceOverview.tsx", "src/pages/ExperienceDetail.tsx", "src/pages/ChallengeOverview.tsx", "src/pages/ChallengeDetail.tsx"]) {
    const source = await read(path);
    assert.match(source, /usePageSeo\(/, path);
    assert.doesNotMatch(source, /\bsetPageSeo\b/, path);
  }
  assert.match(await read("src/App.tsx"), /<PageSeoEnabled\.Provider value=\{false\}>/);
});
