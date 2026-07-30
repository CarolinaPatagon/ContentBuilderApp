import type { GeneratedArticle } from "@/lib/types";

/** Renders a generated article as a single Markdown file with YAML frontmatter. */
export function articleToMarkdown(article: GeneratedArticle): string {
  const { metadata } = article;
  const frontmatter = [
    "---",
    `title: "${metadata.title.replace(/"/g, '\\"')}"`,
    `meta_description: "${metadata.metaDescription.replace(/"/g, '\\"')}"`,
    `slug: "${metadata.slug}"`,
    `canonical_url: "${metadata.canonicalUrl ?? ""}"`,
    `keyword_principal: "${article.keywordPrincipal}"`,
    `empresa_marca: "${article.empresaMarca}"`,
    `idioma: "${article.idioma}"`,
    `tags: [${metadata.tags.map((t) => `"${t}"`).join(", ")}]`,
    "---",
    "",
  ].join("\n");

  const faqSection =
    article.faq.length > 0
      ? [
          "",
          "## Preguntas frecuentes",
          "",
          ...article.faq.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
        ].join("\n")
      : "";

  return `${frontmatter}# ${article.titleH1}\n\n${article.contentMarkdown}\n${faqSection}`;
}
