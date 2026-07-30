import { NextResponse } from "next/server";

import { estimateBatchCost } from "@/lib/generation/estimate";
import { DEFAULT_MODEL_ID } from "@/lib/generation/models";
import { getStrategy } from "@/lib/supabase/repository";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const rowNumbers: number[] | undefined = body.rowNumbers;
    const model: string = body.model || DEFAULT_MODEL_ID;

    const result = await getStrategy(id);
    if (!result) {
      return NextResponse.json({ error: "Estrategia no encontrada." }, { status: 404 });
    }

    const rows = rowNumbers
      ? result.rows.filter((r) => rowNumbers.includes(r.rowNumber))
      : result.rows;

    const estimate = await estimateBatchCost(rows, model);
    return NextResponse.json(estimate);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al estimar el coste.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
