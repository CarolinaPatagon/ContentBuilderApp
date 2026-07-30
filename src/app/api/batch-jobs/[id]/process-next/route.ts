import { NextResponse } from "next/server";

import { claimAndProcessNext } from "@/lib/queue/batchRunner";

// A single call claims and fully generates one article (one Claude request).
// Keep this comfortably above the slowest expected generation time; raise it
// further if you switch to a higher `effort` level or a slower model.
// Hobby/Pro Vercel plans allow up to 60s without Fluid Compute — bump this
// (and your plan) if generations routinely take longer.
export const maxDuration = 60;

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const model: string | undefined = body.model;
    const siteUrl: string | undefined = body.siteUrl;

    const result = await claimAndProcessNext(id, { model, siteUrl });
    if (!result) {
      return NextResponse.json({ error: "Job no encontrado." }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al procesar el siguiente artículo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
