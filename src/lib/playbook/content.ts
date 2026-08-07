import "server-only";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const CONTENT_ROOT = path.join(process.cwd(), "src/content/pharma-logistics-ai-playbook");

export interface PlaybookPage {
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

/** Resolves a URL slug (e.g. ["roles", "qa-compliance"]) to its markdown content, if any. */
export function loadMarkdownPage(slugParts: string[]): PlaybookPage | null {
  const joined = slugParts.join("/");
  const candidates = slugParts.length === 0 ? ["index.md"] : [`${joined}.md`, `${joined}/index.md`];
  for (const candidate of candidates) {
    const raw = readMarkdownFile(candidate);
    if (raw !== null) return parseMarkdown(raw);
  }
  return null;
}
