import { NextResponse } from "next/server";

import { buildStrategyTemplate } from "@/lib/excel/template";

export async function GET() {
  const buffer = await buildStrategyTemplate();
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="plantilla-estrategia-seo.xlsx"',
    },
  });
}
