import { NextResponse } from "next/server";

import { getArticle, updateArticleContent } from "@/lib/supabase/repository";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const article = await getArticle(id);
    if (!article) {
      return NextResponse.json({ error: "Artículo no encontrado." }, { status: 404 });
    }
    return NextResponse.json({ article });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al obtener el artículo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const current = await getArticle(id);
    if (!current) {
      return NextResponse.json({ error: "Artículo no encontrado." }, { status: 404 });
    }

    // Manual edits after generation move an approved article back to review,
    // so nothing reaches export without a fresh human look.
    const nextStatus = current.status === "aprobado" ? "en_revision" : current.status;

    const updated = await updateArticleContent(
      id,
      {
        titleH1: body.titleH1,
        contentMarkdown: body.contentMarkdown,
        faq: body.faq,
        metadata: body.metadata,
        status: body.status ?? nextStatus,
      },
      body.editedBy
    );

    if (!updated) {
      return NextResponse.json({ error: "No se pudo actualizar el artículo." }, { status: 500 });
    }

    return NextResponse.json({ article: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al actualizar el artículo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
