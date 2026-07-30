import JSZip from "jszip";

import { articleToDocxBuffer } from "@/lib/export/docx";
import { articlesToCsv } from "@/lib/export/csv";
import { articleToHtml } from "@/lib/export/html";
import { articleToMarkdown } from "@/lib/export/markdown";
import type { ExportFormat, GeneratedArticle } from "@/lib/types";

function safeFileName(article: GeneratedArticle): string {
  const base = article.metadata.slug || article.keywordPrincipal;
  return base
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export interface ExportResult {
  buffer: Buffer;
  fileName: string;
  contentType: string;
}

/** Builds a downloadable export for a batch of articles in the requested format. */
export async function buildExport(
  articles: GeneratedArticle[],
  format: ExportFormat
): Promise<ExportResult> {
  if (format === "csv") {
    return {
      buffer: Buffer.from(articlesToCsv(articles), "utf-8"),
      fileName: "articulos-metadata.csv",
      contentType: "text/csv",
    };
  }

  if (articles.length === 1) {
    const article = articles[0];
    const name = safeFileName(article);
    if (format === "md") {
      return {
        buffer: Buffer.from(articleToMarkdown(article), "utf-8"),
        fileName: `${name}.md`,
        contentType: "text/markdown",
      };
    }
    if (format === "html") {
      return {
        buffer: Buffer.from(articleToHtml(article), "utf-8"),
        fileName: `${name}.html`,
        contentType: "text/html",
      };
    }
    return {
      buffer: await articleToDocxBuffer(article),
      fileName: `${name}.docx`,
      contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };
  }

  const zip = new JSZip();
  for (const article of articles) {
    const name = safeFileName(article);
    if (format === "md") {
      zip.file(`${name}.md`, articleToMarkdown(article));
    } else if (format === "html") {
      zip.file(`${name}.html`, articleToHtml(article));
    } else {
      zip.file(`${name}.docx`, await articleToDocxBuffer(article));
    }
  }

  const buffer = await zip.generateAsync({ type: "nodebuffer" });
  return { buffer, fileName: `articulos-${format}.zip`, contentType: "application/zip" };
}
