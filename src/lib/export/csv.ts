import type { GeneratedArticle } from "@/lib/types";

const COLUMNS = [
  "keyword_principal",
  "empresa_marca",
  "idioma",
  "cluster",
  "tipo_contenido",
  "status",
  "title",
  "meta_description",
  "slug",
  "canonical_url",
  "og_title",
  "og_description",
  "og_image_alt",
  "tags",
  "word_count",
  "search_intent_confidence",
] as const;

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Renders metadata for a batch of articles as a single CSV file. */
export function articlesToCsv(articles: GeneratedArticle[]): string {
  const rows = articles.map((a) =>
    [
      a.keywordPrincipal,
      a.empresaMarca,
      a.idioma,
      a.cluster,
      a.tipoContenido,
      a.status,
      a.metadata.title,
      a.metadata.metaDescription,
      a.metadata.slug,
      a.metadata.canonicalUrl ?? "",
      a.metadata.ogTitle,
      a.metadata.ogDescription,
      a.metadata.ogImageAlt,
      a.metadata.tags.join("|"),
      String(a.checklist.wordCount),
      String(a.checklist.searchIntentConfidence),
    ]
      .map((v) => csvEscape(String(v)))
      .join(",")
  );

  return [COLUMNS.join(","), ...rows].join("\n");
}
