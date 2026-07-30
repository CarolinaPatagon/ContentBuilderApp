import { NextResponse } from "next/server";

import { generateArticle } from "@/lib/generation/generateArticle";
import { DEFAULT_MODEL_ID } from "@/lib/generation/models";
import {
  getArticle,
  getStrategyRowByNumber,
  markArticleError,
  markArticleGenerating,
  saveArticleResult,
} from "@/lib/supabase/repository";

// A single Claude generation call can take longer than the 10s serverless
// default, especially at higher effort levels.
export const maxDuration = 60;

/**
 * Regenerates an article from its original strategy row. An optional
 * `instruction` is appended to the row's strategic notes so the user can
 * steer a specific section ("make the FAQ longer", "add a comparison table")
 * without hand-editing Markdown — this is the "regenerate section" affordance
 * from a single full-article regeneration, not a true partial diff.
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const body = await request.json().catch(() => ({}));
    const instruction: string | undefined = body.instruction;
    const model: string = body.model || DEFAULT_MODEL_ID;

    const article = await getArticle(id);
    if (!article) {
      return NextResponse.json({ error: "Artículo no encontrado." }, { status: 404 });
    }

    const row = await getStrategyRowByNumber(article.strategyId, article.rowNumber);
    if (!row) {
      return NextResponse.json({ error: "No se encontró la fila de estrategia original." }, { status: 404 });
    }

    if (instruction) {
      row.notasEstrategicas = [row.notasEstrategicas, `Instrucción de regeneración: ${instruction}`]
        .filter(Boolean)
        .join("\n");
    }

    await markArticleGenerating(id);
    const result = await generateArticle(row, { model, siteUrl: body.siteUrl });
    await saveArticleResult(id, result);

    const updated = await getArticle(id);
    return NextResponse.json({ article: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al regenerar el artículo.";
    await markArticleError(id, message).catch(() => {});
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
