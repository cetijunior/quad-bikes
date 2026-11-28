// Renders every route to static HTML after `vite build`, so each page ships
// real content + its own <head> (title, description, canonical, OG, JSON-LD).
// The client bundle then hydrates it.

import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const SSR = path.join(ROOT, "dist-ssr");

const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");
const entry = (await fs.readdir(SSR)).find((f) => /^entry-server\.m?js$/.test(f));
const { render, headHtml, ROUTES } = await import(pathToFileURL(path.join(SSR, entry)).href);
const { SITE_URL } = await import(pathToFileURL(path.join(ROOT, "src/site.js")).href);

const page = (url) =>
  template.replace("<!--app-head-->", headHtml(url)).replace("<!--app-html-->", render(url));

for (const url of Object.keys(ROUTES)) {
  // "/tours" -> dist/tours.html, which Cloudflare serves at /tours with no redirect.
  const out = url === "/" ? path.join(DIST, "index.html") : path.join(DIST, `${url.slice(1)}.html`);
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, page(url));
  console.log(`prerendered ${url}`);
}
await fs.writeFile(path.join(DIST, "404.html"), page("/404"));
console.log("prerendered 404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(ROUTES)
  .map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
await fs.writeFile(path.join(DIST, "sitemap.xml"), sitemap);
await fs.writeFile(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await fs.rm(SSR, { recursive: true, force: true });
