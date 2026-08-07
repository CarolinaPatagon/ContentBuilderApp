/**
 * Generates a fully static HTML export of the Cold Chain / Pharma Logistics AI Playbook —
 * real .html files, one per page, deployable to any static host without a Node server.
 *
 * Run with: npm run export:playbook
 *
 * Deploy the contents of static-export/ so that the "pharma-logistics-ai-playbook" folder
 * lands at that same path on the target domain (e.g. upload static-export/pharma-logistics-ai-playbook
 * as https://yourdomain.com/pharma-logistics-ai-playbook/) — the content's internal links are
 * absolute paths under that prefix.
 */
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { SECTIONS, STANDALONE_PAGES, findSection, type PlaybookSection } from "../src/lib/playbook/manifest";

const BASE = "/pharma-logistics-ai-playbook";
const SITE_TITLE = "Pharma Logistics AI Playbook";
const OUT_ROOT = path.join(process.cwd(), "static-export", "pharma-logistics-ai-playbook");
const CONTENT_ROOT = path.join(process.cwd(), "src/content/pharma-logistics-ai-playbook");

// Mirrors src/lib/playbook/content.ts, minus the `server-only` guard (irrelevant to a plain
// Node script, and that package throws unconditionally outside Next's server compilation).
interface PlaybookPage {
  title: string;
  descriptionText: string;
  html: string;
}

function readMarkdownFile(relativePath: string): string | null {
  const filePath = path.join(CONTENT_ROOT, relativePath);
  if (path.relative(CONTENT_ROOT, filePath).startsWith("..")) return null;
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }
}

function extractDescription(bodyAfterTitle: string): string {
  const firstParagraph = bodyAfterTitle
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block.length > 0 && !block.startsWith("#"));
  if (!firstParagraph) return "";
  const plain = firstParagraph
    .replace(/^[-*+>]\s+/, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}…` : plain;
}

function parseMarkdown(raw: string): PlaybookPage {
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : "Untitled";
  const bodyAfterTitle = titleMatch ? raw.slice((titleMatch.index ?? 0) + titleMatch[0].length) : raw;
  const html = marked.parse(raw, { async: false }) as string;
  return { title, descriptionText: extractDescription(bodyAfterTitle), html };
}

function loadMarkdownPage(slugParts: string[]): PlaybookPage | null {
  const joined = slugParts.join("/");
  const candidates = slugParts.length === 0 ? ["index.md"] : [`${joined}.md`, `${joined}/index.md`];
  for (const candidate of candidates) {
    const raw = readMarkdownFile(candidate);
    if (raw !== null) return parseMarkdown(raw);
  }
  return null;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type Crumb = { label: string; href?: string };

function renderBreadcrumbs(crumbs: Crumb[]): string {
  return `<nav aria-label="Breadcrumb" class="breadcrumbs">${crumbs
    .map((crumb, index) => {
      const sep = index > 0 ? '<span class="sep">/</span>' : "";
      const inner = crumb.href
        ? `<a href="${crumb.href}">${escapeHtml(crumb.label)}</a>`
        : `<span class="current">${escapeHtml(crumb.label)}</span>`;
      return `${sep}${inner}`;
    })
    .join("")}</nav>`;
}

function renderNav(): string {
  const sectionLinks = SECTIONS.map(
    (section) => `<a href="${BASE}/${section.key}/">${escapeHtml(section.title)}</a>`
  ).join("");
  const standaloneLinks = STANDALONE_PAGES.map(
    (page) => `<a href="${BASE}/${page.slug}/">${escapeHtml(page.title)}</a>`
  ).join("");
  return `<header class="site-header">
  <div class="site-header-inner">
    <a href="${BASE}/" class="brand">${escapeHtml(SITE_TITLE)}</a>
    <nav aria-label="Primary" class="primary-nav">${sectionLinks}${standaloneLinks}</nav>
  </div>
</header>`;
}

const PAGE_TEMPLATE = (opts: { title: string; description: string; breadcrumbsHtml: string; bodyHtml: string }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(opts.title)}</title>
${opts.description ? `<meta name="description" content="${escapeHtml(opts.description)}" />` : ""}
<style>
  :root {
    color-scheme: light dark;
    --bg: #ffffff;
    --fg: #171717;
    --muted: #6b6b6b;
    --border: #e5e5e5;
    --link: #1d4ed8;
    --link-hover: #1e3a8a;
    --card-bg: #fafafa;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #111111;
      --fg: #f2f2f2;
      --muted: #a3a3a3;
      --border: #2e2e2e;
      --link: #7dabff;
      --link-hover: #a9c6ff;
      --card-bg: #1a1a1a;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--fg);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.6;
  }
  a { color: var(--link); text-decoration: none; }
  a:hover { color: var(--link-hover); text-decoration: underline; }
  .site-header { border-bottom: 1px solid var(--border); }
  .site-header-inner {
    max-width: 72rem;
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .brand { font-size: 1.125rem; font-weight: 600; color: var(--fg); }
  .primary-nav { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; font-size: 0.9rem; }
  .primary-nav a { color: var(--muted); }
  main {
    max-width: 42rem;
    margin: 0 auto;
    padding: 2.5rem 1.5rem;
  }
  .breadcrumbs { margin-bottom: 1.5rem; font-size: 0.875rem; color: var(--muted); }
  .breadcrumbs .sep { margin: 0 0.5rem; }
  .breadcrumbs .current { color: var(--fg); }
  article h1 { font-size: 1.875rem; margin: 0 0 0.75rem; letter-spacing: -0.01em; }
  article h2 { font-size: 1.375rem; margin: 2rem 0 0.75rem; }
  article h3 { font-size: 1.1rem; margin: 1.5rem 0 0.5rem; }
  article p { margin: 0.9rem 0; }
  article ul, article ol { margin: 0.9rem 0; padding-left: 1.4rem; }
  article li { margin: 0.35rem 0; }
  article blockquote {
    margin: 1.2rem 0;
    padding: 0.75rem 1rem;
    border-left: 3px solid var(--border);
    background: var(--card-bg);
    color: var(--muted);
  }
  article table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.2rem 0;
    font-size: 0.9rem;
  }
  article th, article td {
    border: 1px solid var(--border);
    padding: 0.5rem 0.65rem;
    text-align: left;
    vertical-align: top;
  }
  article th { background: var(--card-bg); }
  article code { background: var(--card-bg); padding: 0.1rem 0.3rem; border-radius: 3px; font-size: 0.9em; }
  .section-list { list-style: none; padding: 0; margin: 1.5rem 0; }
  .section-list li { margin: 0.6rem 0; }
  .section-list a { font-weight: 500; }
  footer.site-footer {
    border-top: 1px solid var(--border);
    margin-top: 3rem;
  }
  footer.site-footer .inner {
    max-width: 72rem;
    margin: 0 auto;
    padding: 1.5rem;
    font-size: 0.8rem;
    color: var(--muted);
  }
</style>
</head>
<body>
${renderNav()}
<main>
${opts.breadcrumbsHtml}
<article>
${opts.bodyHtml}
</article>
</main>
<footer class="site-footer">
  <div class="inner">${escapeHtml(SITE_TITLE)} — a knowledge base for AI-assisted pharma cold chain logistics.</div>
</footer>
</body>
</html>
`;

function writePage(relDir: string, html: string) {
  const dir = path.join(OUT_ROOT, relDir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf-8");
}

function renderSectionIndex(section: PlaybookSection): string {
  const items = section.items
    .map(
      (item) =>
        `<li><a href="${BASE}/${section.key}/${item.slug}/">${escapeHtml(item.title)}</a></li>`
    )
    .join("");
  return `<h1>${escapeHtml(section.title)}</h1>
<p>${escapeHtml(section.description)}</p>
<ul class="section-list">${items}</ul>`;
}

let pageCount = 0;

function buildPage(slugParts: string[], relDir: string) {
  const page = loadMarkdownPage(slugParts);
  const section = slugParts.length === 2 ? findSection(slugParts[0]) : undefined;

  if (page) {
    const crumbs: Crumb[] = [{ label: "Home", href: `${BASE}/` }];
    if (section) crumbs.push({ label: section.title, href: `${BASE}/${section.key}/` });
    if (slugParts.length > 0) crumbs.push({ label: page.title });

    const html = PAGE_TEMPLATE({
      title: slugParts.length === 0 ? page.title : `${page.title} | ${SITE_TITLE}`,
      description: page.descriptionText,
      breadcrumbsHtml: slugParts.length > 0 ? renderBreadcrumbs(crumbs) : "",
      bodyHtml: page.html,
    });
    writePage(relDir, html);
    pageCount++;
    return;
  }

  const listedSection = slugParts.length === 1 ? findSection(slugParts[0]) : undefined;
  if (listedSection) {
    const html = PAGE_TEMPLATE({
      title: `${listedSection.title} | ${SITE_TITLE}`,
      description: listedSection.description,
      breadcrumbsHtml: renderBreadcrumbs([{ label: "Home", href: `${BASE}/` }, { label: listedSection.title }]),
      bodyHtml: renderSectionIndex(listedSection),
    });
    writePage(relDir, html);
    pageCount++;
    return;
  }

  throw new Error(`No content found for slug: /${slugParts.join("/")}`);
}

function main() {
  if (fs.existsSync(OUT_ROOT)) fs.rmSync(OUT_ROOT, { recursive: true, force: true });

  // Home
  buildPage([], ".");

  // Standalone pages (ai-landscape)
  for (const page of STANDALONE_PAGES) {
    buildPage([page.slug], page.slug);
  }

  // Sections + their items
  for (const section of SECTIONS) {
    buildPage([section.key], section.key);
    for (const item of section.items) {
      buildPage([section.key, item.slug], path.join(section.key, item.slug));
    }
  }

  console.log(`✓ Exported ${pageCount} static HTML pages to ${path.relative(process.cwd(), OUT_ROOT)}`);
}

main();
