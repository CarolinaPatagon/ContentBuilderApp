import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";

import type { GeneratedArticle } from "@/lib/types";

/** Splits a line on **bold** markers into TextRuns. Italics/links are left as plain text. */
function parseInline(line: string): TextRun[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return new TextRun({ text: part.slice(2, -2), bold: true });
    }
    return new TextRun(part);
  });
}

function markdownToParagraphs(markdown: string): Paragraph[] {
  const lines = markdown.split("\n");
  const paragraphs: Paragraph[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    if (!line.trim()) continue;

    if (line.startsWith("### ")) {
      paragraphs.push(new Paragraph({ text: line.slice(4), heading: HeadingLevel.HEADING_3 }));
    } else if (line.startsWith("## ")) {
      paragraphs.push(new Paragraph({ text: line.slice(3), heading: HeadingLevel.HEADING_2 }));
    } else if (line.startsWith("# ")) {
      paragraphs.push(new Paragraph({ text: line.slice(2), heading: HeadingLevel.HEADING_1 }));
    } else if (/^[-*]\s+/.test(line)) {
      paragraphs.push(
        new Paragraph({ children: parseInline(line.replace(/^[-*]\s+/, "")), bullet: { level: 0 } })
      );
    } else if (/^\|.*\|$/.test(line)) {
      // Simplified table rendering: pipes become tab-separated text.
      // Full grid tables are out of scope for the MVP exporter.
      paragraphs.push(new Paragraph({ text: line.replace(/^\||\|$/g, "").split("|").join("   |   ") }));
    } else {
      paragraphs.push(new Paragraph({ children: parseInline(line) }));
    }
  }

  return paragraphs;
}

/** Renders a generated article as a .docx Buffer. */
export async function articleToDocxBuffer(article: GeneratedArticle): Promise<Buffer> {
  const { metadata } = article;

  const faqParagraphs =
    article.faq.length > 0
      ? [
          new Paragraph({ text: "Preguntas frecuentes", heading: HeadingLevel.HEADING_2 }),
          ...article.faq.flatMap((f) => [
            new Paragraph({ text: f.question, heading: HeadingLevel.HEADING_3 }),
            new Paragraph({ text: f.answer }),
          ]),
        ]
      : [];

  const metadataAppendix = [
    new Paragraph({ text: "Metadatos SEO", heading: HeadingLevel.HEADING_2 }),
    new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun(metadata.title)] }),
    new Paragraph({
      children: [new TextRun({ text: "Meta description: ", bold: true }), new TextRun(metadata.metaDescription)],
    }),
    new Paragraph({ children: [new TextRun({ text: "Slug: ", bold: true }), new TextRun(metadata.slug)] }),
    new Paragraph({
      children: [new TextRun({ text: "Canonical URL: ", bold: true }), new TextRun(metadata.canonicalUrl ?? "")],
    }),
    new Paragraph({ children: [new TextRun({ text: "Tags: ", bold: true }), new TextRun(metadata.tags.join(", "))] }),
  ];

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({ text: article.titleH1, heading: HeadingLevel.TITLE }),
          ...markdownToParagraphs(article.contentMarkdown),
          ...faqParagraphs,
          ...metadataAppendix,
        ],
      },
    ],
  });

  return Packer.toBuffer(doc);
}
