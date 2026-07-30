import { NextResponse } from "next/server";

import { listApprovedArticles } from "@/lib/supabase/repository";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const empresaMarca = url.searchParams.get("empresa_marca") ?? undefined;
    const articles = await listApprovedArticles(empresaMarca);
    return NextResponse.json({ articles });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al listar artículos.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
