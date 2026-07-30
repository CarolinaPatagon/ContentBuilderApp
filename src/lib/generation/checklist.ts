import type { FaqItem, QualityChecklist, StrategyRow } from "@/lib/types";

export interface ModelSelfChecklist {
  hasDirectAnswerIntro: boolean;
  searchIntentConfidence: number;
  ctaPlacementSuggestion: string;
  socialProofSuggestion: string;
  notes: string[];
}

function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function wordCount(markdown: string): number {
  const stripped = markdown.replace(/[#*_>`|-]/g, " ");
  return stripped.split(/\s+/).filter(Boolean).length;
}

/** Combines objective heuristics computed from the draft with the model's self-report. */
export function computeChecklist(
  row: StrategyRow,
  titleH1: string,
  metadataTitle: string,
  contentMarkdown: string,
  faq: FaqItem[],
  selfChecklist: ModelSelfChecklist
): QualityChecklist {
  const keyword = normalize(row.keywordPrincipal);
  const titleNorm = normalize(`${titleH1} ${metadataTitle}`);
  const bodyNorm = normalize(contentMarkdown);

  const firstParagraph = contentMarkdown
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .find((p) => p.length > 0 && !p.startsWith("#")) ?? "";

  const count = wordCount(contentMarkdown);
  const target = row.longitudObjetivo ?? 1200;

  const internalLinksUsed = (contentMarkdown.match(/\[[^\]]+\]\([^)]+\)/g) ?? []).length;
  const headerStructureOk = /^##\s+/m.test(contentMarkdown) || /^###\s+/m.test(contentMarkdown);

  const clampedConfidence = Math.max(0, Math.min(100, Math.round(selfChecklist.searchIntentConfidence)));

  return {
    keywordInTitle: titleNorm.includes(keyword),
    keywordInFirstParagraph: normalize(firstParagraph).includes(keyword),
    headerStructureOk,
    wordCount: count,
    wordCountVsTarget: target > 0 ? Math.round((count / target) * 100) : null,
    internalLinksUsed,
    faqCount: faq.length,
    hasDirectAnswerIntro: selfChecklist.hasDirectAnswerIntro,
    searchIntentConfidence: clampedConfidence,
    ctaPlacementSuggestion: selfChecklist.ctaPlacementSuggestion,
    socialProofSuggestion: selfChecklist.socialProofSuggestion,
    notes: [
      ...selfChecklist.notes,
      !bodyNorm.includes(keyword) ? "La keyword principal no aparece literalmente en el cuerpo; revisar densidad." : "",
      internalLinksUsed === 0 && row.enlazadoInterno.length > 0
        ? "No se detectaron enlaces internos en Markdown pese a haber enlazado_interno definido; revisar manualmente."
        : "",
    ].filter(Boolean),
  };
}
