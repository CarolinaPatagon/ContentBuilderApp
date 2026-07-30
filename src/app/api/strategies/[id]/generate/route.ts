import { NextResponse } from "next/server";

import { DEFAULT_MODEL_ID } from "@/lib/generation/models";
import { startBatch, type BatchRow } from "@/lib/queue/batchRunner";
import { getStrategy, listArticlesByStrategy } from "@/lib/supabase/repository";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const rowNumbers: number[] | undefined = body.rowNumbers;
    const model: string = body.model || DEFAULT_MODEL_ID;
    const concurrency: number = body.concurrency || 3;
    const siteUrl: string | undefined = body.siteUrl;

    const strategy = await getStrategy(id);
    if (!strategy) {
      return NextResponse.json({ error: "Estrategia no encontrada." }, { status: 404 });
    }

    const articles = await listArticlesByStrategy(id);
    const rowByNumber = new Map(strategy.rows.map((r) => [r.rowNumber, r]));

    const targetArticles = articles.filter((a) => {
      if (rowNumbers && rowNumbers.length > 0) return rowNumbers.includes(a.rowNumber);
      return a.status === "pendiente" || a.status === "error";
    });

    const batchRows: BatchRow[] = targetArticles
      .map((a) => {
        const row = rowByNumber.get(a.rowNumber);
        return row ? { articleId: a.id, row } : null;
      })
      .filter((r): r is BatchRow => r !== null);

    if (batchRows.length === 0) {
      return NextResponse.json(
        { error: "No hay filas pendientes para generar con los criterios indicados." },
        { status: 400 }
      );
    }

    const jobId = await startBatch({
      strategyId: id,
      rows: batchRows,
      concurrency,
      model,
      siteUrl,
    });

    return NextResponse.json({ jobId, total: batchRows.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al iniciar la generación.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
