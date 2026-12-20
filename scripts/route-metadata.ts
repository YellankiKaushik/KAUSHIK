import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { projectCatalog } from "../src/data/projectCatalog.js";
import { eventCatalog } from "../src/data/eventCatalog.js";

const origin = "https://kaaush.vercel.app";
const escape = (value: string) => value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);

export function detailMetadata() {
  return [
    ...projectCatalog.filter(project => !project.limited).map(project => ({ path: `/project/${project.slug}`, title: project.title, description: project.description })),
    ...eventCatalog.map(event => ({ path: `/event/${event.slug}`, title: event.title, description: event.description })),
  ];
}

export function detailHtml(template: string, route: ReturnType<typeof detailMetadata>[number]) {
  const title = escape(`${route.title} | Kaushik Yellanki`);
  const description = escape(route.description);
  const url = escape(origin + route.path);
  const replace = (pattern: RegExp, value: string, html: string) => {
    if (!pattern.test(html)) throw new Error(`Missing HTML metadata field: ${pattern.source}`);
    return html.replace(pattern, (_match, prefix: string, suffix: string) => prefix + value + suffix);
  };
  let html = replace(/(<title>)[\s\S]*?(<\/title>)/, title, template);
  for (const [key, value] of [["description", description], ["og:title", title], ["og:description", description], ["og:url", url], ["twitter:title", title], ["twitter:description", description]]) {
    html = replace(new RegExp(`(<meta (?:name|property)="${key}"\\s+content=")[^"]*("\\s*/?>)`), value, html);
  }
  return replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, url, html);
}

// Emit only approved indexable details from existing public projections. No SSR,
// private records, new script, new route, or hosting setting is needed.
export function detailMetadataPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "portfolio-detail-metadata",
    apply: "build",
    configResolved(value) { config = value; },
    async closeBundle() {
      if (config.build.ssr) return;
      const out = resolve(config.root, config.build.outDir);
      const template = await readFile(resolve(out, "index.html"), "utf8");
      const sitemap = await readFile(resolve(out, "sitemap.xml"), "utf8");
      const indexed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]));
      const routes = detailMetadata();
      for (const route of routes) {
        if (!/^\/(project|event)\/[a-z0-9-]+$/.test(route.path) || !indexed.has(origin + route.path)) throw new Error(`Unapproved detail metadata route: ${route.path}`);
        const folder = resolve(out, route.path.slice(1));
        await mkdir(folder, { recursive: true });
        await writeFile(resolve(folder, "index.html"), detailHtml(template, route));
      }
      console.log(`Generated ${routes.length} indexable detail metadata documents.`);
    },
  };
}
