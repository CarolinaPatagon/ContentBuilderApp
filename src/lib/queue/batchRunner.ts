import "server-only";

import { randomUUID } from "node:crypto";

import { generateArticle } from "@/lib/generation/generateArticle";
import {
  claimNextArticle,
  createBatchJob,
  getArticlesProgress,
  getBatchJob,
  getStrategyRowByNumber,
  markArticleError,
  markBatchJobStatus,
  saveArticleResult,
} from "@/lib/supabase/repository";
import type { BatchJobItemState, BatchJobProgress, BatchJobState, StrategyRow } from "@/lib/types";

export interface BatchRow {
  articleId: string;
  row: StrategyRow;
}

export interface CreateBatchJobOptions {
  strategyId: string;
  rows: BatchRow[];
  concurrency?: number;
  model?: string;
}

const DEFAULT_CONCURRENCY = 3;

/**
 * Creates the batch job manifest and returns immediately — no processing
 * happens here. This app targets serverless deployment (Vercel): a
 * long-lived background loop started from an API route would be frozen the
 * moment the HTTP response is sent, silently abandoning the batch. Instead,
 * the client drives the work by repeatedly calling `claimAndProcessNext`
 * (via POST /api/batch-jobs/[id]/process-next) with N parallel "workers" —
 * each call is a single short-lived request that claims and generates
 * exactly one article, which fits comfortably inside a serverless function's
 * execution limit. See README's "Procesamiento en batch en producción".
 */
export async function createBatchJobManifest(options: CreateBatchJobOptions): Promise<BatchJobState> {
  const concurrency = options.concurrency ?? DEFAULT_CONCURRENCY;

  const items: BatchJobItemState[] = options.rows.map(({ articleId, row }) => ({
    articleId,
    rowNumber: row.rowNumber,
    keywordPrincipal: row.keywordPrincipal,
    status: "pendiente",
    attempts: 0,
    errorMessage: null,
  }));

  const job: BatchJobState = {
    id: randomUUID(),
    strategyId: options.strategyId,
    status: "running",
    concurrency,
    model: options.model ?? null,
    total: items.length,
    completed: 0,
    failed: 0,
    items,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await createBatchJob(job);
  return job;
}

export interface ProcessNextResult extends BatchJobProgress {
  processed: boolean;
  articleId: string | null;
}

/**
 * Claims and fully processes exactly one article for this job, then returns
 * the up-to-date progress. Safe to call from several concurrent requests at
 * once (the underlying claim is a conditional DB update) — that's how the
 * client achieves "concurrency" without a server-side worker pool.
 */
export async function claimAndProcessNext(
  jobId: string,
  options: { model?: string; siteUrl?: string } = {}
): Promise<ProcessNextResult | null> {
  const job = await getBatchJob(jobId);
  if (!job) return null;

  const model = options.model || job.model || undefined;
  const claimed = await claimNextArticle(job.items.map((i) => i.articleId));

  if (!claimed) {
    const progress = await getArticlesProgress(job.items);
    if (progress.done) {
      await markBatchJobStatus(jobId, "completed", { completed: progress.completed, failed: progress.failed });
    }
    return { processed: false, articleId: null, ...progress };
  }

  const row = await getStrategyRowByNumber(job.strategyId, claimed.rowNumber);

  if (!row) {
    await markArticleError(claimed.id, "No se encontró la fila de estrategia original.");
  } else {
    try {
      const result = await generateArticle(row, { model, siteUrl: options.siteUrl });
      await saveArticleResult(claimed.id, result);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error desconocido durante la generación.";
      await markArticleError(claimed.id, message);
    }
  }

  const progress = await getArticlesProgress(job.items);
  if (progress.done) {
    await markBatchJobStatus(jobId, "completed", { completed: progress.completed, failed: progress.failed });
  }
  return { processed: true, articleId: claimed.id, ...progress };
}

export async function getBatchJobProgress(jobId: string): Promise<(BatchJobState & BatchJobProgress) | null> {
  const job = await getBatchJob(jobId);
  if (!job) return null;
  const progress = await getArticlesProgress(job.items);
  return { ...job, ...progress };
}
