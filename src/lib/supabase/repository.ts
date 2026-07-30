import "server-only";

import { getSupabaseServerClient } from "@/lib/supabase/server";
import type {
  ArticleMetadata,
  ArticleStatus,
  BatchJobItemState,
  BatchJobState,
  BatchJobStatus,
  FaqItem,
  GeneratedArticle,
  ParsedStrategy,
  QualityChecklist,
  StrategyRow,
} from "@/lib/types";

interface StrategyRecord {
  id: string;
  name: string;
  file_name: string;
  detected_columns: Record<string, string>;
  unmapped_headers: string[];
  issues: ParsedStrategy["issues"];
  row_count: number;
  created_at: string;
}

interface ArticleRecord {
  id: string;
  strategy_id: string;
  row_number: number;
  empresa_marca: string;
  idioma: string;
  keyword_principal: string;
  cluster: string;
  tipo_contenido: string;
  status: ArticleStatus;
  title_h1: string;
  content_markdown: string;
  faq: FaqItem[];
  metadata: ArticleMetadata;
  checklist: QualityChecklist;
  model: string | null;
  input_tokens: number | null;
  output_tokens: number | null;
  error_message: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

function articleFromRecord(r: ArticleRecord): GeneratedArticle {
  return {
    id: r.id,
    strategyId: r.strategy_id,
    rowNumber: r.row_number,
    empresaMarca: r.empresa_marca,
    idioma: r.idioma,
    keywordPrincipal: r.keyword_principal,
    cluster: r.cluster,
    tipoContenido: r.tipo_contenido as GeneratedArticle["tipoContenido"],
    status: r.status,
    titleH1: r.title_h1,
    contentMarkdown: r.content_markdown,
    faq: r.faq ?? [],
    metadata: r.metadata,
    checklist: r.checklist,
    model: r.model ?? "",
    inputTokens: r.input_tokens,
    outputTokens: r.output_tokens,
    errorMessage: r.error_message,
    version: r.version,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

/** Persists a freshly parsed strategy file + its rows. Returns the strategy id. */
export async function saveStrategy(
  name: string,
  parsed: ParsedStrategy
): Promise<{ strategyId: string }> {
  const supabase = getSupabaseServerClient();

  const { data: strategy, error: strategyError } = await supabase
    .from("strategies")
    .insert({
      name,
      file_name: parsed.fileName,
      detected_columns: parsed.detectedColumns,
      unmapped_headers: parsed.unmappedHeaders,
      issues: parsed.issues,
      row_count: parsed.rows.length,
    })
    .select("id")
    .single();

  if (strategyError || !strategy) {
    throw new Error(`No se pudo guardar la estrategia: ${strategyError?.message}`);
  }

  if (parsed.rows.length > 0) {
    const { error: rowsError } = await supabase.from("strategy_rows").insert(
      parsed.rows.map((row) => ({
        strategy_id: strategy.id,
        row_number: row.rowNumber,
        data: row,
      }))
    );
    if (rowsError) {
      throw new Error(`No se pudieron guardar las filas de estrategia: ${rowsError.message}`);
    }

    const { error: articlesError } = await supabase.from("articles").insert(
      parsed.rows.map((row) => ({
        strategy_id: strategy.id,
        row_number: row.rowNumber,
        empresa_marca: row.empresaMarca,
        idioma: row.idioma,
        keyword_principal: row.keywordPrincipal,
        cluster: row.cluster,
        tipo_contenido: row.tipoContenido,
        status: "pendiente",
      }))
    );
    if (articlesError) {
      throw new Error(`No se pudieron crear los artículos placeholder: ${articlesError.message}`);
    }
  }

  return { strategyId: strategy.id };
}

export async function listStrategies(): Promise<
  (StrategyRecord & { articleCounts: Record<ArticleStatus, number> })[]
> {
  const supabase = getSupabaseServerClient();
  const { data: strategies, error } = await supabase
    .from("strategies")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  if (!strategies) return [];

  const results = [];
  for (const s of strategies as StrategyRecord[]) {
    const { data: articles } = await supabase
      .from("articles")
      .select("status")
      .eq("strategy_id", s.id);

    const counts: Record<string, number> = {};
    for (const a of articles ?? []) {
      counts[a.status] = (counts[a.status] ?? 0) + 1;
    }
    results.push({ ...s, articleCounts: counts as Record<ArticleStatus, number> });
  }
  return results;
}

export async function getStrategy(strategyId: string): Promise<{
  strategy: StrategyRecord;
  rows: StrategyRow[];
} | null> {
  const supabase = getSupabaseServerClient();
  const { data: strategy, error } = await supabase
    .from("strategies")
    .select("*")
    .eq("id", strategyId)
    .single();

  if (error || !strategy) return null;

  const { data: rows } = await supabase
    .from("strategy_rows")
    .select("data")
    .eq("strategy_id", strategyId)
    .order("row_number", { ascending: true });

  return {
    strategy,
    rows: (rows ?? []).map((r) => r.data as StrategyRow),
  };
}

export async function listArticlesByStrategy(strategyId: string): Promise<GeneratedArticle[]> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("strategy_id", strategyId)
    .order("row_number", { ascending: true });

  if (error) throw new Error(error.message);
  return (data as ArticleRecord[]).map(articleFromRecord);
}

export async function getArticle(articleId: string): Promise<GeneratedArticle | null> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", articleId)
    .single();

  if (error || !data) return null;
  return articleFromRecord(data as ArticleRecord);
}

export async function listApprovedArticles(empresaMarca?: string): Promise<GeneratedArticle[]> {
  const supabase = getSupabaseServerClient();
  let query = supabase.from("articles").select("*").eq("status", "aprobado");
  if (empresaMarca) query = query.eq("empresa_marca", empresaMarca);
  const { data, error } = await query.order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as ArticleRecord[]).map(articleFromRecord);
}

export async function getStrategyRowByNumber(
  strategyId: string,
  rowNumber: number
): Promise<StrategyRow | null> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("strategy_rows")
    .select("data")
    .eq("strategy_id", strategyId)
    .eq("row_number", rowNumber)
    .single();

  if (error || !data) return null;
  return data.data as StrategyRow;
}

export async function getArticlesByIds(ids: string[]): Promise<GeneratedArticle[]> {
  if (ids.length === 0) return [];
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("articles").select("*").in("id", ids);
  if (error) throw new Error(error.message);
  return (data as ArticleRecord[]).map(articleFromRecord);
}

/** Checks for existing keyword coverage for a brand, to avoid cannibalization. */
export async function findExistingCoverage(
  empresaMarca: string,
  keywords: string[]
): Promise<Map<string, { articleId: string; status: ArticleStatus }[]>> {
  const supabase = getSupabaseServerClient();
  const lowered = keywords.map((k) => k.toLowerCase());
  const { data, error } = await supabase
    .from("articles")
    .select("id,keyword_principal,status")
    .eq("empresa_marca", empresaMarca)
    .in("keyword_principal", lowered);

  if (error || !data) return new Map();

  const map = new Map<string, { articleId: string; status: ArticleStatus }[]>();
  for (const row of data as { id: string; keyword_principal: string; status: ArticleStatus }[]) {
    const key = row.keyword_principal.toLowerCase();
    const list = map.get(key) ?? [];
    list.push({ articleId: row.id, status: row.status });
    map.set(key, list);
  }
  return map;
}

export interface ArticleGenerationResult {
  titleH1: string;
  contentMarkdown: string;
  faq: FaqItem[];
  metadata: ArticleMetadata;
  checklist: QualityChecklist;
  model: string;
  inputTokens: number;
  outputTokens: number;
}

export async function markArticleGenerating(articleId: string): Promise<void> {
  const supabase = getSupabaseServerClient();
  await supabase.from("articles").update({ status: "generando", error_message: null }).eq("id", articleId);
}

export async function saveArticleResult(
  articleId: string,
  result: ArticleGenerationResult
): Promise<void> {
  const supabase = getSupabaseServerClient();
  await supabase
    .from("articles")
    .update({
      status: "borrador",
      title_h1: result.titleH1,
      content_markdown: result.contentMarkdown,
      faq: result.faq,
      metadata: result.metadata,
      checklist: result.checklist,
      model: result.model,
      input_tokens: result.inputTokens,
      output_tokens: result.outputTokens,
      error_message: null,
    })
    .eq("id", articleId);
}

export async function markArticleError(articleId: string, message: string): Promise<void> {
  const supabase = getSupabaseServerClient();
  await supabase
    .from("articles")
    .update({ status: "error", error_message: message })
    .eq("id", articleId);
}

export async function updateArticleContent(
  articleId: string,
  patch: Partial<{
    titleH1: string;
    contentMarkdown: string;
    faq: FaqItem[];
    metadata: ArticleMetadata;
    status: ArticleStatus;
  }>,
  editedBy?: string
): Promise<GeneratedArticle | null> {
  const supabase = getSupabaseServerClient();
  const current = await getArticle(articleId);
  if (!current) return null;

  // Snapshot the previous version before overwriting, so edits are recoverable.
  await supabase.from("article_versions").insert({
    article_id: articleId,
    version: current.version,
    title_h1: current.titleH1,
    content_markdown: current.contentMarkdown,
    faq: current.faq,
    metadata: current.metadata,
    edited_by: editedBy ?? null,
  });

  const dbPatch: Record<string, unknown> = { version: current.version + 1 };
  if (patch.titleH1 !== undefined) dbPatch.title_h1 = patch.titleH1;
  if (patch.contentMarkdown !== undefined) dbPatch.content_markdown = patch.contentMarkdown;
  if (patch.faq !== undefined) dbPatch.faq = patch.faq;
  if (patch.metadata !== undefined) dbPatch.metadata = patch.metadata;
  if (patch.status !== undefined) dbPatch.status = patch.status;

  const { data, error } = await supabase
    .from("articles")
    .update(dbPatch)
    .eq("id", articleId)
    .select("*")
    .single();

  if (error || !data) return null;
  return articleFromRecord(data as ArticleRecord);
}

function batchJobFromRow(data: {
  id: string;
  strategy_id: string;
  status: BatchJobStatus;
  concurrency: number;
  model: string | null;
  total: number;
  completed: number;
  failed: number;
  items: BatchJobItemState[];
  started_at: string;
  updated_at: string;
}): BatchJobState {
  return {
    id: data.id,
    strategyId: data.strategy_id,
    status: data.status,
    concurrency: data.concurrency,
    model: data.model,
    total: data.total,
    completed: data.completed,
    failed: data.failed,
    items: data.items,
    startedAt: data.started_at,
    updatedAt: data.updated_at,
  };
}

export async function createBatchJob(job: BatchJobState): Promise<void> {
  const supabase = getSupabaseServerClient();
  await supabase.from("batch_jobs").insert({
    id: job.id,
    strategy_id: job.strategyId,
    status: job.status,
    concurrency: job.concurrency,
    model: job.model,
    total: job.total,
    completed: job.completed,
    failed: job.failed,
    items: job.items,
    started_at: job.startedAt,
  });
}

export async function markBatchJobStatus(
  jobId: string,
  status: BatchJobStatus,
  counts?: { completed: number; failed: number }
): Promise<void> {
  const supabase = getSupabaseServerClient();
  await supabase
    .from("batch_jobs")
    .update({ status, ...(counts ?? {}) })
    .eq("id", jobId);
}

export async function getBatchJob(jobId: string): Promise<BatchJobState | null> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("batch_jobs").select("*").eq("id", jobId).single();
  if (error || !data) return null;
  return batchJobFromRow(data);
}

export async function getLatestBatchJobForStrategy(
  strategyId: string
): Promise<BatchJobState | null> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("batch_jobs")
    .select("*")
    .eq("strategy_id", strategyId)
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;
  return batchJobFromRow(data);
}

const MAX_GENERATION_ATTEMPTS = 3;

export interface ClaimedArticle {
  id: string;
  rowNumber: number;
  attempts: number;
}

/**
 * Atomically claims the next processable article for a serverless batch
 * worker: prefers never-tried rows, falls back to failed rows that haven't
 * exhausted MAX_GENERATION_ATTEMPTS. The conditional `.eq("status", ...)` on
 * the update means only one concurrent caller ever wins a given row — safe
 * to call from several parallel client-driven "workers" at once.
 */
export async function claimNextArticle(articleIds: string[]): Promise<ClaimedArticle | null> {
  if (articleIds.length === 0) return null;
  const supabase = getSupabaseServerClient();

  const { data: candidates } = await supabase
    .from("articles")
    .select("id,row_number,status,generation_attempts")
    .in("id", articleIds)
    .in("status", ["pendiente", "error"])
    .order("row_number", { ascending: true })
    .limit(20);

  if (!candidates || candidates.length === 0) return null;

  const ordered = [
    ...candidates.filter((c) => c.status === "pendiente"),
    ...candidates.filter((c) => c.status === "error" && c.generation_attempts < MAX_GENERATION_ATTEMPTS),
  ];

  for (const candidate of ordered) {
    const nextAttempts = candidate.generation_attempts + 1;
    const { data } = await supabase
      .from("articles")
      .update({ status: "generando", generation_attempts: nextAttempts, error_message: null })
      .eq("id", candidate.id)
      .eq("status", candidate.status)
      .select("id,row_number")
      .maybeSingle();

    if (data) {
      return { id: data.id, rowNumber: data.row_number, attempts: nextAttempts };
    }
    // Another concurrent worker claimed this row first — try the next candidate.
  }

  return null;
}

/**
 * Live progress for a batch job, always derived from `articles` (never from
 * a possibly-stale count cached on `batch_jobs`) so a page reload or a
 * resumed job after a closed tab reports the true current state.
 */
export async function getArticlesProgress(manifest: BatchJobItemState[]): Promise<{
  items: BatchJobItemState[];
  completed: number;
  failed: number;
  pending: number;
  done: boolean;
}> {
  const supabase = getSupabaseServerClient();
  const ids = manifest.map((m) => m.articleId);
  if (ids.length === 0) {
    return { items: [], completed: 0, failed: 0, pending: 0, done: true };
  }

  const { data, error } = await supabase
    .from("articles")
    .select("id,status,error_message,generation_attempts")
    .in("id", ids);
  if (error) throw new Error(error.message);

  const byId = new Map((data ?? []).map((r) => [r.id, r]));
  const items: BatchJobItemState[] = manifest.map((m) => {
    const row = byId.get(m.articleId);
    return {
      ...m,
      status: (row?.status as ArticleStatus) ?? "pendiente",
      errorMessage: row?.error_message ?? null,
      attempts: row?.generation_attempts ?? 0,
    };
  });

  let completed = 0;
  let failed = 0;
  let pending = 0;
  for (const item of items) {
    if (item.status === "borrador" || item.status === "en_revision" || item.status === "aprobado") {
      completed += 1;
    } else if (item.status === "error" && item.attempts >= MAX_GENERATION_ATTEMPTS) {
      failed += 1;
    } else {
      pending += 1;
    }
  }

  return { items, completed, failed, pending, done: pending === 0 };
}
