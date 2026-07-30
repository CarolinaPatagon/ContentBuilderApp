import { NextResponse } from "next/server";

import { parseStrategyFile } from "@/lib/excel/parser";
import { readUploadedFile } from "@/lib/excel/readUpload";

export async function POST(request: Request) {
  try {
    const { buffer, fileName } = await readUploadedFile(request);
    const parsed = await parseStrategyFile(buffer, fileName);
    return NextResponse.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al leer el archivo.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
