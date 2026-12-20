import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFile } from "node:fs/promises";
import { createServer } from "vite";

const vite = await createServer({ appType: "custom", server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] } });
after(() => vite.close());
const { detailMetadata, detailHtml } = await vite.ssrLoadModule("/scripts/route-metadata.ts");
const template = await readFile(new URL("../index.html", import.meta.url), "utf8");
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");

test("build-time project and event metadata exactly matches public detail sitemap entries", () => {
  const routes = detailMetadata();
  const fromSitemap = [...sitemap.matchAll(/<loc>https:\/\/kaaush\.vercel\.app(\/(?:project|event)\/[^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(routes.length, 74);
  assert.deepEqual(routes.map(route => route.path).sort(), fromSitemap.sort());
  assert.equal(new Set(routes.map(route => route.path)).size, routes.length);
  for (const route of routes) {
    const html = detailHtml(template, route);
    assert.ok(html.includes(`rel="canonical" href="https://kaaush.vercel.app${route.path}"`));
    assert.ok(!html.includes("<title>Kaushik Yellanki | AI Software Engineer</title>"));
    // No inline script changes; existing CSP hashes remain valid.
    const scripts = source => [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]);
    assert.deepEqual(scripts(html), scripts(template));
  }
});

test("detail metadata escapes attributes and text without injecting markup", () => {
  const html = detailHtml(template, { path: "/project/example", title: 'A & <script> "B"', description: 'C " D < E' });
  assert.ok(html.includes("A &amp; &lt;script&gt; &quot;B&quot; | Kaushik Yellanki"));
  assert.ok(html.includes("C &quot; D &lt; E"));
});
