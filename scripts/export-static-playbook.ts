/**
 * Generates a fully static HTML export of the Cold Chain / Pharma Logistics AI Playbook —
 * real .html files, one per page, deployable to any static host without a Node server.
 *
 * Run with: npm run export:playbook
 *
 * All internal links are relative, so the exported "pharma-logistics-ai-playbook" folder is
 * fully portable: open static-export/pharma-logistics-ai-playbook/index.html directly in a
 * browser to click around locally, or upload the folder to any path on any static host.
 */
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { SECTIONS, STANDALONE_PAGES, findSection, type PlaybookSection } from "../src/lib/playbook/manifest";
import { getPageDates } from "../src/lib/playbook/dates";
import { SITE_URL } from "../src/lib/site-config";

const BASE = "/pharma-logistics-ai-playbook";
const SITE_TITLE = "Pharma Logistics AI Playbook";
const EXPORT_ROOT = path.join(process.cwd(), "static-export");
const OUT_ROOT = path.join(EXPORT_ROOT, "pharma-logistics-ai-playbook");
const CONTENT_ROOT = path.join(process.cwd(), "src/content/pharma-logistics-ai-playbook");

/** Absolute URL for a page — used only for canonical/OG/JSON-LD/sitemap tags, which require
 * absolute URLs by spec. Assumes this exported folder becomes the site root at SITE_URL; if
 * you deploy it under a different domain, set NEXT_PUBLIC_SITE_URL before running this script. */
function absoluteUrl(slugParts: string[]): string {
  return `${SITE_URL}${BASE}${slugParts.length ? `/${slugParts.join("/")}` : ""}`;
}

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

/** Relative href from the page at `fromRelDir` (relative to OUT_ROOT, "." for the home page) to
 * `toRelPath` (also relative to OUT_ROOT, "" for home). Points at the literal index.html file
 * rather than a bare directory — a directory-only href like "workflows/" only auto-resolves to
 * index.html when a web server does that resolution (which is what testing via `npx serve` or a
 * real static host does). Plain file:// browsing does no such thing, so the link must name the
 * file explicitly to work with zero server. */
function relFrom(fromRelDir: string, toRelPath: string): string {
  const fromAbs = path.resolve("/__root__", fromRelDir === "." ? "" : fromRelDir);
  const toAbs = path.resolve("/__root__", toRelPath);
  const rel = path.relative(fromAbs, toAbs).split(path.sep).join("/");
  return rel === "" ? "index.html" : `${rel}/index.html`;
}

const BODY_LINK_RE = new RegExp(`href="${BASE}(/[^"]*)?"`, "g");

/** Rewrites the absolute /pharma-logistics-ai-playbook/... hrefs baked into the rendered
 * Markdown body into paths relative to the page currently being built. */
function rewriteBodyLinks(html: string, fromRelDir: string): string {
  return html.replace(BODY_LINK_RE, (_match, subpath: string | undefined) => {
    const target = (subpath ?? "").replace(/^\/+/, "").replace(/\/+$/, "");
    return `href="${relFrom(fromRelDir, target)}"`;
  });
}

type Crumb = { label: string; href?: string };

function breadcrumbJsonLd(crumbs: Crumb[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: crumb.href } : {}),
    })),
  };
}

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

const roleSection = findSection("roles");
const workflowSection = findSection("workflows");
const featuredSection = findSection("featured-workflows");
const promptSection = findSection("prompts");
const governanceSection = findSection("governance");

const FOOTER_COLUMNS: { heading: string; links: { label: string; target: string }[] }[] = [
  {
    heading: "Core Sections",
    links: [
      ...(roleSection?.items.map((item) => ({ label: item.title, target: `roles/${item.slug}` })) ?? []),
      { label: "Governance", target: "governance" },
      { label: "AI Landscape", target: "ai-landscape" },
      { label: "Stress Tests", target: "stress-tests" },
      { label: "About", target: "about" },
    ],
  },
  {
    heading: "Workflows",
    links: [
      ...(workflowSection?.items.map((item) => ({ label: item.title, target: `workflows/${item.slug}` })) ?? []),
      ...(featuredSection?.items.map((item) => ({
        label: item.title,
        target: `featured-workflows/${item.slug}`,
      })) ?? []),
    ],
  },
  {
    heading: "Prompt Libraries",
    links: [
      { label: "AI Prompt Libraries", target: "prompts" },
      ...(promptSection?.items.map((item) => ({ label: item.title, target: `prompts/${item.slug}` })) ?? []),
    ],
  },
  {
    heading: "Governance Resources",
    links: [
      { label: "AI Governance Framework", target: "governance" },
      ...(governanceSection?.items.map((item) => ({ label: item.title, target: `governance/${item.slug}` })) ?? []),
    ],
  },
];

function renderFooter(fromRelDir: string): string {
  const columns = FOOTER_COLUMNS.map((column) => {
    const links = column.links
      .map((link) => `<li><a href="${relFrom(fromRelDir, link.target)}">${escapeHtml(link.label)}</a></li>`)
      .join("");
    return `<div class="footer-col"><h2>${escapeHtml(column.heading)}</h2><ul>${links}</ul></div>`;
  }).join("");
  return `<footer class="site-footer">
  <div class="footer-columns">${columns}</div>
  <div class="footer-bottom">${escapeHtml(SITE_TITLE)} — a knowledge base for AI-assisted pharma cold chain logistics.</div>
</footer>`;
}

function renderNav(fromRelDir: string): string {
  const sectionLinks = SECTIONS.map(
    (section) => `<a href="${relFrom(fromRelDir, section.key)}">${escapeHtml(section.title)}</a>`
  ).join("");
  const standaloneLinks = STANDALONE_PAGES.map(
    (page) => `<a href="${relFrom(fromRelDir, page.slug)}">${escapeHtml(page.title)}</a>`
  ).join("");
  return `<header class="site-header">
  <div class="site-header-inner">
    <a href="${relFrom(fromRelDir, "")}" class="brand">${escapeHtml(SITE_TITLE)}</a>
    <nav aria-label="Primary" class="primary-nav">${sectionLinks}${standaloneLinks}</nav>
  </div>
</header>`;
}

function jsonLdScript(data: Record<string, unknown>): string {
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

const SITE_JSON_LD = [
  { "@context": "https://schema.org", "@type": "WebSite", name: SITE_TITLE, url: `${SITE_URL}${BASE}` },
  { "@context": "https://schema.org", "@type": "Organization", name: SITE_TITLE, url: `${SITE_URL}${BASE}` },
]
  .map(jsonLdScript)
  .join("\n");

const PAGE_TEMPLATE = (opts: {
  title: string;
  description: string;
  fromRelDir: string;
  canonical: string;
  breadcrumbsHtml: string;
  bodyHtml: string;
  jsonLdHtml: string;
  lastUpdatedHtml?: string;
}) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(opts.title)}</title>
${opts.description ? `<meta name="description" content="${escapeHtml(opts.description)}" />` : ""}
<link rel="canonical" href="${opts.canonical}" />
<meta property="og:title" content="${escapeHtml(opts.title)}" />
${opts.description ? `<meta property="og:description" content="${escapeHtml(opts.description)}" />` : ""}
<meta property="og:url" content="${opts.canonical}" />
<meta property="og:site_name" content="${escapeHtml(SITE_TITLE)}" />
<meta property="og:type" content="article" />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="${escapeHtml(opts.title)}" />
${opts.description ? `<meta name="twitter:description" content="${escapeHtml(opts.description)}" />` : ""}
${SITE_JSON_LD}
${opts.jsonLdHtml}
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
  .last-updated { margin-top: 2.5rem; border-top: 1px solid var(--border); padding-top: 1rem; font-size: 0.75rem; color: var(--muted); }
  footer.site-footer {
    border-top: 1px solid var(--border);
    margin-top: 3rem;
  }
  .footer-columns {
    max-width: 72rem;
    margin: 0 auto;
    padding: 2.5rem 1.5rem;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  @media (min-width: 640px) { .footer-columns { grid-template-columns: repeat(3, 1fr); } }
  @media (min-width: 1024px) { .footer-columns { grid-template-columns: repeat(4, 1fr); } }
  .footer-col h2 {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    margin: 0;
  }
  .footer-col ul { list-style: none; margin: 0.75rem 0 0; padding: 0; }
  .footer-col li { margin: 0.5rem 0; }
  .footer-col a { font-size: 0.875rem; color: var(--muted); }
  .footer-col a:hover { color: var(--fg); }
  .footer-bottom {
    border-top: 1px solid var(--border);
    max-width: 72rem;
    margin: 0 auto;
    padding: 1.5rem;
    font-size: 0.8rem;
    color: var(--muted);
  }
</style>
</head>
<body>
${renderNav(opts.fromRelDir)}
<main>
${opts.breadcrumbsHtml}
<article>
${opts.bodyHtml}
${opts.lastUpdatedHtml ?? ""}
</article>
</main>
${renderFooter(opts.fromRelDir)}
</body>
</html>
`;

function writePage(relDir: string, html: string) {
  const dir = path.join(OUT_ROOT, relDir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf-8");
}

function renderSectionIndex(section: PlaybookSection, fromRelDir: string): string {
  const items = section.items
    .map(
      (item) =>
        `<li><a href="${relFrom(fromRelDir, `${section.key}/${item.slug}`)}">${escapeHtml(item.title)}</a></li>`
    )
    .join("");
  return `<h1>${escapeHtml(section.title)}</h1>
<p>${escapeHtml(section.description)}</p>
<ul class="section-list">${items}</ul>`;
}

let pageCount = 0;
const builtSlugs: string[][] = [];

function buildPage(slugParts: string[], relDir: string) {
  const page = loadMarkdownPage(slugParts);
  const section = slugParts.length === 2 ? findSection(slugParts[0]) : undefined;

  if (page) {
    const crumbs: Crumb[] = [{ label: "Home", href: relFrom(relDir, "") }];
    const absoluteCrumbs: Crumb[] = [{ label: "Home", href: absoluteUrl([]) }];
    if (section) {
      crumbs.push({ label: section.title, href: relFrom(relDir, section.key) });
      absoluteCrumbs.push({ label: section.title, href: absoluteUrl([section.key]) });
    }
    if (slugParts.length > 0) {
      crumbs.push({ label: page.title });
      absoluteCrumbs.push({ label: page.title });
    }
    const canonical = absoluteUrl(slugParts);
    const dates = getPageDates(slugParts);
    const jsonLdHtml = [
      slugParts.length > 0 ? breadcrumbJsonLd(absoluteCrumbs) : null,
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: page.title,
        description: page.descriptionText || undefined,
        url: canonical,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: SITE_TITLE, url: `${SITE_URL}${BASE}` },
        ...(dates ? { datePublished: dates.created, dateModified: dates.modified } : {}),
      },
    ]
      .filter((x): x is Record<string, unknown> => x !== null)
      .map(jsonLdScript)
      .join("\n");

    const html = PAGE_TEMPLATE({
      title: slugParts.length === 0 ? page.title : `${page.title} | ${SITE_TITLE}`,
      description: page.descriptionText,
      fromRelDir: relDir,
      canonical,
      breadcrumbsHtml: slugParts.length > 0 ? renderBreadcrumbs(crumbs) : "",
      bodyHtml: rewriteBodyLinks(page.html, relDir),
      jsonLdHtml,
      lastUpdatedHtml: dates
        ? `<p class="last-updated">Last updated ${new Date(dates.modified).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>`
        : undefined,
    });
    writePage(relDir, html);
    pageCount++;
    builtSlugs.push(slugParts);
    return;
  }

  const listedSection = slugParts.length === 1 ? findSection(slugParts[0]) : undefined;
  if (listedSection) {
    const canonical = absoluteUrl(slugParts);
    const jsonLdHtml = breadcrumbJsonLd([
      { label: "Home", href: absoluteUrl([]) },
      { label: listedSection.title },
    ]);
    const html = PAGE_TEMPLATE({
      title: `${listedSection.title} | ${SITE_TITLE}`,
      description: listedSection.description,
      fromRelDir: relDir,
      canonical,
      breadcrumbsHtml: renderBreadcrumbs([{ label: "Home", href: relFrom(relDir, "") }, { label: listedSection.title }]),
      bodyHtml: renderSectionIndex(listedSection, relDir),
      jsonLdHtml: jsonLdScript(jsonLdHtml),
    });
    writePage(relDir, html);
    pageCount++;
    builtSlugs.push(slugParts);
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

  writeSitemap();
  writeRobotsTxt();
  copyLlmsTxt();

  console.log(`✓ Exported ${pageCount} static HTML pages to ${path.relative(process.cwd(), OUT_ROOT)}`);
}

/** robots.txt, sitemap.xml, and llms.txt are written at EXPORT_ROOT (siblings of the
 * pharma-logistics-ai-playbook folder) — these files must live at the domain root per their
 * respective specs, so this assumes the exported folder becomes the site root at SITE_URL.
 * If instead you're mounting this content under an existing site, merge these into that
 * site's own root-level files rather than uploading them as-is. */
function writeSitemap() {
  const urls = builtSlugs
    .map((slugParts) => {
      const loc = absoluteUrl(slugParts);
      const dates = getPageDates(slugParts);
      const lastmod = dates ? `\n<lastmod>${dates.modified}</lastmod>` : "";
      return `<url>\n<loc>${loc}</loc>${lastmod}\n</url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(EXPORT_ROOT, "sitemap.xml"), xml, "utf-8");
}

const AI_CRAWLER_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
];

function writeRobotsTxt() {
  const lines = [
    "User-Agent: *",
    "Allow: /",
    "",
    ...AI_CRAWLER_USER_AGENTS.flatMap((ua) => [`User-Agent: ${ua}`, `Allow: ${BASE}`, ""]),
    `Sitemap: ${SITE_URL}/sitemap.xml`,
  ];
  fs.writeFileSync(path.join(EXPORT_ROOT, "robots.txt"), `${lines.join("\n")}\n`, "utf-8");
}

function copyLlmsTxt() {
  const src = path.join(process.cwd(), "public/llms.txt");
  if (!fs.existsSync(src)) {
    console.log("  (skipped llms.txt — run `npm run generate:llms-txt` first)");
    return;
  }
  fs.copyFileSync(src, path.join(EXPORT_ROOT, "llms.txt"));
}

main();
