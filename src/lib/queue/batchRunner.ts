import "server-only";

import { randomUUID } from "node:crypto";

import PQueue from "p-queue";

import { generateArticle } from "@/lib/generation/generateArticle";
import {
  createBatchJob,
  getBatchJob,
  markArticleError,
  markArticleGenerating,
  saveArticleResult,
  updateBatchJob,
} from "@/lib/supabase/repository";
import type { BatchJobItemState, BatchJobState, StrategyRow } from "@/lib/types";

export interface BatchRow {
  articleId: string;
  row: StrategyRow;
}

export interface RunBatchOptions {
  strategyId: string;
  rows: BatchRow[];
  concurrency?: number;
  model?: string;
  siteUrl?: string;
}

const DEFAULT_CONCURRENCY = 3;
const MAX_ATTEMPTS = 3;
const BASE_BACKOFF_MS = 2000;

function isRetryable(error: unknown): boolean {
  const status = (error as { status?: number })?.status;
  if (typeof status === "number") {
    return status === 429 || status >= 500;
  }
  return true; // network errors etc: worth one retry
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Kicks off batch generation. Returns immediately with the job id; processing
 * continues in the background on this Node process. Each article's result is
 * persisted to Supabase as soon as it completes, so a crash mid-batch never
 * loses already-generated articles — only the not-yet-processed rows need
 * re-running (re-launch generation for rows still in "pendiente"/"error").
 *
 * Caveat: this relies on the server process staying alive after the HTTP
 * response is sent (true for `next start` / a long-running Node server). On
 * serverless platforms that freeze the process after the response, replace
 * this with a durable queue (e.g. a cron-polled Supabase table, QStash, or a
 * dedicated worker process).
 */
export async function startBatch(options: RunBatchOptions): Promise<string> {
  const concurrency = options.concurrency ?? DEFAULT_CONCURRENCY;
  const jobId = randomUUID();

  const items: BatchJobItemState[] = options.rows.map(({ articleId, row }) => ({
    articleId,
    rowNumber: row.rowNumber,
    keywordPrincipal: row.keywordPrincipal,
    status: "pendiente",
    attempts: 0,
    errorMessage: null,
  }));

  const job: BatchJobState = {
    id: jobId,
    strategyId: options.strategyId,
    status: "running",
    concurrency,
    total: items.length,
    completed: 0,
    failed: 0,
    items,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await createBatchJob(job);

  // Fire-and-forget: process in the background, persisting progress as we go.
  void processBatch(job, options).catch(() => {
    // Errors for individual rows are already captured per-item; a rejection
    // here would only mean the queue itself broke, which we can't recover.
  });

  return jobId;
}

async function processBatch(job: BatchJobState, options: RunBatchOptions) {
  const queue = new PQueue({ concurrency: job.concurrency });

  const tasks = options.rows.map(({ articleId, row }, index) =>
    queue.add(async () => {
      await processOne(job, articleId, row, index, options);
    })
  );

  await Promise.all(tasks);

  job.status = "completed";
  await updateBatchJob(job);
}

async function processOne(
  job: BatchJobState,
  articleId: string,
  row: StrategyRow,
  index: number,
  options: RunBatchOptions
) {
  job.items[index].status = "generando";
  await markArticleGenerating(articleId);
  await updateBatchJob(job);

  let lastError: unknown = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    job.items[index].attempts = attempt;
    try {
      const result = await generateArticle(row, { model: options.model, siteUrl: options.siteUrl });
      await saveArticleResult(articleId, result);
      job.items[index].status = "borrador";
      job.items[index].errorMessage = null;
      job.completed += 1;
      await updateBatchJob(job);
      return;
    } catch (error) {
      lastError = error;
      if (attempt < MAX_ATTEMPTS && isRetryable(error)) {
        await sleep(BASE_BACKOFF_MS * 2 ** (attempt - 1));
        continue;
      }
      break;
    }
  }

  const message = lastError instanceof Error ? lastError.message : "Error desconocido durante la generación.";
  await markArticleError(articleId, message);
  job.items[index].status = "error";
  job.items[index].errorMessage = message;
  job.failed += 1;
  await updateBatchJob(job);
}

export async function getBatchJobStatus(jobId: string): Promise<BatchJobState | null> {
  return getBatchJob(jobId);
}
