import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const read = path => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Vercel applies security headers, retires the resume and preserves API and SPA routing", async () => {
  const config = JSON.parse(await read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["portfolio-upgrades-2026"], false);
  for (const key of ["rewrites", "redirects", "headers", "cleanUrls", "trailingSlash"]) {
    assert.equal(config[key], undefined, key);
  }
  const [headers, retired, filesystem, fallback] = config.routes;
  assert.equal(headers.continue, true);
  assert.deepEqual(headers.headers, {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  });
  assert.equal(retired.status, 410);
  assert.match("/resume/Kaushik-Resume.pdf", new RegExp(retired.src));
  assert.equal(filesystem.handle, "filesystem");
  assert.equal(fallback.dest, "/index.html");
  assert.deepEqual(fallback.methods, ["GET", "HEAD"]);
  for (const path of ["/", "/projects", "/project/hazlo", "/newsletter", "/newsletter/missing-edition"]) {
    assert.match(path, new RegExp(fallback.src));
  }
  for (const path of ["/api", "/api/portfolio-chat", "/api/missing"]) {
    assert.doesNotMatch(path, new RegExp(fallback.src));
  }
});

test("GitHub Pages stays manual-only and uses a supported Node runtime", async () => {
  const workflow = await read(".github/workflows/deploy.yml");
  assert.match(workflow, /^on:\r?\n\s+workflow_dispatch:\s*\r?\npermissions:/m);
  assert.match(workflow, /node-version: '24'/);
  assert.match(workflow, /npm ci --no-audit --no-fund/);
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
