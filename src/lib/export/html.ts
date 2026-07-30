import { marked } from "marked";

import type { GeneratedArticle } from "@/lib/types";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Renders a generated article as a standalone HTML document ready to paste into a CMS. */
export function articleToHtml(article: GeneratedArticle): string {
  const { metadata } = article;
  const bodyHtml = marked.parse(article.contentMarkdown, { async: false }) as string;

  const faqHtml =
    article.faq.length > 0
      ? `<section class="faq"><h2>Preguntas frecuentes</h2>${article.faq
          .map(
            (f) =>
              `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`
          )
          .join("")}</section>`
      : "";

  const jsonLdScripts = metadata.jsonLd
    .map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`)
    .join("\n");

  return `<!doctype html>
<html lang="${article.idioma}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(metadata.title)}</title>
<meta name="description" content="${escapeHtml(metadata.metaDescription)}" />
${metadata.canonicalUrl ? `<link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}" />` : ""}
<meta property="og:title" content="${escapeHtml(metadata.ogTitle)}" />
<meta property="og:description" content="${escapeHtml(metadata.ogDescription)}" />
${jsonLdScripts}
</head>
<body>
<article>
<h1>${escapeHtml(article.titleH1)}</h1>
${bodyHtml}
${faqHtml}
</article>
</body>
</html>`;
}
