import { NextResponse } from "next/server";

import { buildExport } from "@/lib/export/bundle";
import { getArticlesByIds } from "@/lib/supabase/repository";
import type { ExportFormat } from "@/lib/types";

const VALID_FORMATS: ExportFormat[] = ["docx", "html", "md", "csv"];

// Building many .docx buffers and zipping them can take a few seconds per
// article for large exports.
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const articleIds: string[] = body.articleIds ?? [];
    const format: ExportFormat = body.format;

    if (!VALID_FORMATS.includes(format)) {
      return NextResponse.json({ error: "Formato de exportación no soportado." }, { status: 400 });
    }
    if (articleIds.length === 0) {
      return NextResponse.json({ error: "Selecciona al menos un artículo para exportar." }, { status: 400 });
    }

    const articles = await getArticlesByIds(articleIds);
    const nonApproved = articles.filter((a) => a.status !== "aprobado");
    if (nonApproved.length > 0) {
      return NextResponse.json(
        {
          error: `${nonApproved.length} artículo(s) seleccionados no están aprobados. Aprueba todos los artículos antes de exportar.`,
        },
        { status: 400 }
      );
    }

    const { buffer, fileName, contentType } = await buildExport(articles, format);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al exportar.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
