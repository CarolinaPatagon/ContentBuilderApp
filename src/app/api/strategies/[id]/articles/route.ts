import { NextResponse } from "next/server";

import { listArticlesByStrategy } from "@/lib/supabase/repository";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const articles = await listArticlesByStrategy(id);
    return NextResponse.json({ articles });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al listar artículos.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
