import { NextResponse } from "next/server";

import { updateArticleContent } from "@/lib/supabase/repository";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const updated = await updateArticleContent(id, { status: "aprobado" });
    if (!updated) {
      return NextResponse.json({ error: "Artículo no encontrado." }, { status: 404 });
    }
    return NextResponse.json({ article: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al aprobar el artículo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
