import { NextResponse } from "next/server";

import { parseStrategyFile } from "@/lib/excel/parser";
import { listStrategies, saveStrategy } from "@/lib/supabase/repository";

export async function GET() {
  try {
    const strategies = await listStrategies();
    return NextResponse.json({ strategies });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al listar estrategias.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const name = String(formData.get("name") || "");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No se recibió ningún archivo." }, { status: 400 });
    }
    if (!name.trim()) {
      return NextResponse.json({ error: "El nombre de la estrategia es obligatorio." }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const parsed = await parseStrategyFile(buffer, file.name);

    if (parsed.rows.length === 0) {
      return NextResponse.json(
        { error: "El archivo no contiene filas válidas. Revisa los errores de validación.", issues: parsed.issues },
        { status: 400 }
      );
    }

    const { strategyId } = await saveStrategy(name, parsed);
    return NextResponse.json({ strategyId, parsed });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al importar la estrategia.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
