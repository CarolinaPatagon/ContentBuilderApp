import { NextResponse } from "next/server";

import { getArticlesProgress, getLatestBatchJobForStrategy } from "@/lib/supabase/repository";

/** Returns the most recent batch job for a strategy (if any) with live progress, so a reopened strategy page can offer to resume an unfinished generation. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const job = await getLatestBatchJobForStrategy(id);
    if (!job) {
      return NextResponse.json({ job: null });
    }
    const progress = await getArticlesProgress(job.items);
    return NextResponse.json({ job: { ...job, ...progress } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al obtener el último job de la estrategia.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
