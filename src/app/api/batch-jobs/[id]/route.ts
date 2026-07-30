import { NextResponse } from "next/server";

import { getBatchJobProgress } from "@/lib/queue/batchRunner";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const job = await getBatchJobProgress(id);
    if (!job) {
      return NextResponse.json({ error: "Job no encontrado." }, { status: 404 });
    }
    return NextResponse.json(job);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al obtener el estado del job.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
