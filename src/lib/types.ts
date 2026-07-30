// Core domain types shared across the app: strategy import, generation engine,
// batch queue, review dashboard and export.

export type SearchIntent =
  | "informacional"
  | "comercial"
  | "transaccional"
  | "navegacional";

export type FunnelStage = "TOFU" | "MOFU" | "BOFU";

export type ContentType =
  | "guia"
  | "comparativa"
  | "caso_de_uso"
  | "glosario"
  | "landing"
  | "blog_post";

export const CONTENT_TYPES: ContentType[] = [
  "guia",
  "comparativa",
  "caso_de_uso",
  "glosario",
  "landing",
  "blog_post",
];

export const SEARCH_INTENTS: SearchIntent[] = [
  "informacional",
  "comercial",
  "transaccional",
  "navegacional",
];

export const FUNNEL_STAGES: FunnelStage[] = ["TOFU", "MOFU", "BOFU"];

/** One row of the parsed keyword/content strategy spreadsheet. */
export interface StrategyRow {
  /** 1-based row number in the source file, for error reporting. */
  rowNumber: number;
  keywordPrincipal: string;
  keywordsSecundarias: string[];
  cluster: string;
  intencionBusqueda: SearchIntent;
  idioma: string;
  volumenBusqueda: number | null;
  dificultad: number | null;
  urlObjetivo: string | null;
  tipoContenido: ContentType;
  empresaMarca: string;
  etapaFunnel: FunnelStage | null;
  ctaObjetivo: string | null;
  enlazadoInterno: string[];
  longitudObjetivo: number | null;
  notasEstrategicas: string | null;
}

export interface RowValidationIssue {
  rowNumber: number;
  field: string;
  message: string;
  severity: "error" | "warning";
}

export interface ParsedStrategy {
  fileName: string;
  detectedColumns: Record<string, string>;
  unmappedHeaders: string[];
  rows: StrategyRow[];
  issues: RowValidationIssue[];
}

export type ArticleStatus =
  | "pendiente"
  | "generando"
  | "borrador"
  | "en_revision"
  | "aprobado"
  | "error";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleMetadata {
  title: string;
  metaDescription: string;
  slug: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  canonicalUrl: string | null;
  imageAltSuggestions: string[];
  tags: string[];
  jsonLd: Record<string, unknown>[];
}

export interface QualityChecklist {
  keywordInTitle: boolean;
  keywordInFirstParagraph: boolean;
  headerStructureOk: boolean;
  wordCount: number;
  wordCountVsTarget: number | null;
  internalLinksUsed: number;
  faqCount: number;
  hasDirectAnswerIntro: boolean;
  searchIntentConfidence: number; // 0-100
  ctaPlacementSuggestion: string;
  socialProofSuggestion: string;
  notes: string[];
}

export interface GeneratedArticle {
  id: string;
  strategyId: string;
  rowNumber: number;
  empresaMarca: string;
  idioma: string;
  keywordPrincipal: string;
  cluster: string;
  tipoContenido: ContentType;
  status: ArticleStatus;
  titleH1: string;
  contentMarkdown: string;
  faq: FaqItem[];
  metadata: ArticleMetadata;
  checklist: QualityChecklist;
  model: string;
  inputTokens: number | null;
  outputTokens: number | null;
  errorMessage: string | null;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface CostEstimate {
  rowCount: number;
  estimatedInputTokens: number;
  estimatedOutputTokens: number;
  estimatedTotalTokens: number;
  estimatedCostUsd: number;
  model: string;
}

export type BatchJobStatus = "queued" | "running" | "completed" | "cancelled";

export interface BatchJobItemState {
  articleId: string;
  rowNumber: number;
  keywordPrincipal: string;
  status: ArticleStatus;
  attempts: number;
  errorMessage: string | null;
}

export interface BatchJobState {
  id: string;
  strategyId: string;
  status: BatchJobStatus;
  concurrency: number;
  model: string | null;
  total: number;
  completed: number;
  failed: number;
  items: BatchJobItemState[];
  startedAt: string;
  updatedAt: string;
}

export interface BatchJobProgress {
  items: BatchJobItemState[];
  completed: number;
  failed: number;
  pending: number;
  done: boolean;
}

export type ExportFormat = "docx" | "html" | "md" | "csv";
