/**
 * Records each content page's real first-commit and most-recent-commit dates from git history,
 * for honest "published"/"last updated" dates (JSON-LD + a visible on-page line) — never fabricated.
 *
 * Run with: npm run generate:dates
 *
 * Re-run this locally (where full git history is available) after editing playbook content,
 * and commit the result. Deliberately NOT run automatically during `next build`: Vercel's
 * default shallow clone would make `git log` return the wrong (or no) per-file history.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const CONTENT_ROOT = path.join(process.cwd(), "src/content/pharma-logistics-ai-playbook");
const OUT_FILE = path.join(process.cwd(), "src/lib/playbook/dates.generated.json");

function walk(dir: string): string[] {
  let files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walk(full));
    else if (entry.name.endsWith(".md")) files.push(full);
  }
  return files;
}

function slugKeyFor(absPath: string): string {
  const rel = path.relative(CONTENT_ROOT, absPath).replace(/\\/g, "/").replace(/\.md$/, "");
  return rel === "index" || rel.endsWith("/index") ? rel.replace(/(^|\/)index$/, "") : rel;
}

function gitDates(absPath: string): { created: string; modified: string } | null {
  const log = execFileSync("git", ["log", "--follow", "--format=%aI", "--", absPath], {
    cwd: process.cwd(),
    encoding: "utf-8",
  })
    .trim()
    .split("\n")
    .filter(Boolean);
  if (log.length === 0) return null;
  return { modified: log[0], created: log[log.length - 1] };
}

function main() {
  const files = walk(CONTENT_ROOT);
  const result: Record<string, { created: string; modified: string }> = {};
  let missing = 0;

  for (const file of files) {
    const dates = gitDates(file);
    if (!dates) {
      missing++;
      continue;
    }
    result[slugKeyFor(file)] = dates;
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, `${JSON.stringify(result, null, 2)}\n`, "utf-8");
  console.log(`✓ Wrote dates for ${Object.keys(result).length} pages to ${path.relative(process.cwd(), OUT_FILE)}`);
  if (missing > 0) console.log(`  (${missing} file(s) have no git history yet — skipped, not fabricated)`);
}

main();
