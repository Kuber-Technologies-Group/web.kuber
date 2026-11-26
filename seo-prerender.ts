import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";
import { SITE_URL, allPages, pageJsonLd, type PageSeo } from "./src/content/seo";

/**
 * After `vite build`, writes one HTML file per page (dist/services/domains/index.html, ...)
 * with that page's title, description, canonical, Open Graph/Twitter tags and JSON-LD
 * already in <head>, plus dist/sitemap.xml. The app itself is unchanged: each file loads the
 * same bundle, React takes over, and <Seo /> keeps the tags right while browsing.
 *
 * Why: crawlers and link previews (WhatsApp, Facebook, LinkedIn, X, often Bing) read the raw
 * HTML and don't run JavaScript, so without this every page looked like the home page.
 * Works on Vercel and on the nginx container, which both serve real files before the SPA fallback.
 */

const attr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const urlFor = (p: PageSeo) => `${SITE_URL}${p.path === "/" ? "/" : p.path}`;

function replaceOrFail(html: string, pattern: RegExp, replacement: string, what: string): string {
  if (!pattern.test(html)) throw new Error(`seo-prerender: could not find ${what} in index.html`);
  return html.replace(pattern, replacement);
}

function setMetaContent(html: string, key: "name" | "property", value: string, content: string): string {
  const re = new RegExp(`(<meta\\s+${key}="${value.replace(/[.:]/g, "\\$&")}"\\s+content=")[^"]*(")`);
  return replaceOrFail(html, re, `$1${attr(content)}$2`, `<meta ${key}="${value}">`);
}

export function renderPage(template: string, page: PageSeo): string {
  let html = template;
  html = replaceOrFail(html, /<title>[\s\S]*?<\/title>/, `<title>${text(page.title)}</title>`, "<title>");
  html = setMetaContent(html, "name", "description", page.description);
  html = setMetaContent(html, "property", "og:title", page.title);
  html = setMetaContent(html, "property", "og:description", page.description);
  html = setMetaContent(html, "property", "og:url", urlFor(page));
  html = setMetaContent(html, "name", "twitter:title", page.title);
  html = setMetaContent(html, "name", "twitter:description", page.description);
  html = replaceOrFail(
    html,
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
    `$1${attr(urlFor(page))}$2`,
    '<link rel="canonical">',
  );

  const extra: string[] = [];
  if (page.noindex) extra.push(`<meta name="robots" content="noindex, follow" />`);
  const jsonLd = pageJsonLd(page);
  // "<" is escaped so the JSON can never close the script tag early
  if (jsonLd) extra.push(`<script type="application/ld+json" id="page-jsonld">${jsonLd.replace(/</g, "\\u003c")}</script>`);
  if (extra.length) html = html.replace("</head>", `  ${extra.join("\n  ")}\n</head>`);
  return html;
}

export function renderSitemap(pages: PageSeo[]): string {
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => {
      const parts = [`<loc>${urlFor(p)}</loc>`];
      if (p.lastmod) parts.push(`<lastmod>${p.lastmod}</lastmod>`);
      if (p.priority !== undefined) parts.push(`<priority>${p.priority.toFixed(1)}</priority>`);
      return `  <url>${parts.join("")}</url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export function seoPrerender(): Plugin {
  let outDir = "dist";
  return {
    name: "seo-prerender",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const template = await readFile(path.join(outDir, "index.html"), "utf8");
      for (const page of allPages) {
        if (page.path === "/404") continue; // unknown URLs fall back to the app, which shows the 404 page
        const file = page.path === "/" ? "index.html" : path.join(page.path.slice(1), "index.html");
        const target = path.join(outDir, file);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, renderPage(template, page));
      }
      await writeFile(path.join(outDir, "sitemap.xml"), renderSitemap(allPages));
      this.info?.(`seo-prerender: wrote ${allPages.length - 1} pages and sitemap.xml`);
    },
  };
}
