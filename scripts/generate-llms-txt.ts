/**
 * Generates public/llms.txt — a curated, markdown-formatted summary of the site for LLMs and
 * AI answer engines to ingest directly, per the emerging llms.txt convention (llmstxt.org).
 *
 * Run with: npm run generate:llms-txt
 */
import fs from "node:fs";
import path from "node:path";
import { SECTIONS, STANDALONE_PAGES } from "../src/lib/playbook/manifest";

const BASE = "/pharma-logistics-ai-playbook";
const SITE_TITLE = "Pharma Logistics AI Playbook";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");
const CONTENT_ROOT = path.join(process.cwd(), "src/content/pharma-logistics-ai-playbook");
const OUT_FILE = path.join(process.cwd(), "public/llms.txt");

function readMarkdownFile(relativePath: string): string | null {
  try {
    return fs.readFileSync(path.join(CONTENT_ROOT, relativePath), "utf-8");
  } catch {
    return null;
  }
}

function firstParagraphAfterTitle(raw: string): string {
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const body = titleMatch ? raw.slice((titleMatch.index ?? 0) + titleMatch[0].length) : raw;
  const firstParagraph = body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block.length > 0 && !block.startsWith("#"));
  if (!firstParagraph) return "";
  return firstParagraph
    .replace(/^[-*+>]\s+/, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function describeSlug(slugParts: string[]): string {
  const joined = slugParts.join("/");
  const raw = readMarkdownFile(`${joined}.md`) ?? readMarkdownFile(`${joined}/index.md`);
  if (!raw) return "";
  const desc = firstParagraphAfterTitle(raw);
  return desc.length > 200 ? `${desc.slice(0, 197)}…` : desc;
}

function line(title: string, slugParts: string[], fallbackDescription: string): string {
  const url = `${SITE_URL}${BASE}${slugParts.length ? `/${slugParts.join("/")}` : ""}`;
  const description = describeSlug(slugParts) || fallbackDescription;
  return description ? `- [${title}](${url}): ${description}` : `- [${title}](${url})`;
}

function main() {
  const rootDesc = describeSlug([]);
  const lines: string[] = [
    `# ${SITE_TITLE}`,
    "",
    `> ${rootDesc || "A knowledge base documenting how AI is used in GDP/GxP-regulated pharma cold chain logistics."}`,
    "",
  ];

  for (const section of SECTIONS) {
    lines.push(`## ${section.title}`, "");
    lines.push(line(section.title, [section.key], section.description));
    for (const item of section.items) {
      lines.push(line(item.title, [section.key, item.slug], ""));
    }
    lines.push("");
  }

  lines.push("## More", "");
  for (const page of STANDALONE_PAGES) {
    lines.push(line(page.title, [page.slug], ""));
  }
  lines.push("");

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, `${lines.join("\n")}\n`, "utf-8");
  console.log(`✓ Wrote ${path.relative(process.cwd(), OUT_FILE)}`);
}

main();
