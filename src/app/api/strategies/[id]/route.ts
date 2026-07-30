import { NextResponse } from "next/server";

import { getStrategy } from "@/lib/supabase/repository";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const result = await getStrategy(id);
    if (!result) {
      return NextResponse.json({ error: "Estrategia no encontrada." }, { status: 404 });
    }
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al obtener la estrategia.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
