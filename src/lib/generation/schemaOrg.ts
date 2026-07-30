import type { ArticleMetadata, FaqItem, StrategyRow } from "@/lib/types";

interface SchemaInput {
  row: StrategyRow;
  titleH1: string;
  metadata: Pick<ArticleMetadata, "title" | "metaDescription" | "canonicalUrl">;
  faq: FaqItem[];
  siteUrl?: string;
}

/** Builds Article, FAQPage and BreadcrumbList JSON-LD ready to paste into the CMS. */
export function buildJsonLd({ row, titleH1, metadata, faq, siteUrl }: SchemaInput): Record<string, unknown>[] {
  const url = metadata.canonicalUrl ?? row.urlObjetivo ?? undefined;
  const base = siteUrl?.replace(/\/$/, "");

  const blocks: Record<string, unknown>[] = [];

  blocks.push({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: titleH1,
    description: metadata.metaDescription,
    ...(url ? { url: base ? `${base}${url}` : url, mainEntityOfPage: base ? `${base}${url}` : url } : {}),
    author: {
      "@type": "Organization",
      name: row.empresaMarca,
    },
    publisher: {
      "@type": "Organization",
      name: row.empresaMarca,
    },
    inLanguage: row.idioma,
    about: row.keywordPrincipal,
  });

  if (faq.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  if (url) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: base ?? "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: row.cluster,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: titleH1,
          item: base ? `${base}${url}` : url,
        },
      ],
    });
  }

  return blocks;
}
