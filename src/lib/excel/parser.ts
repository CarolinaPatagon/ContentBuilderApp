import { Readable } from "node:stream";

import ExcelJS from "exceljs";

import type {
  ContentType,
  FunnelStage,
  ParsedStrategy,
  RowValidationIssue,
  SearchIntent,
  StrategyRow,
} from "@/lib/types";
import {
  matchHeaders,
  normalizeHeader,
  REQUIRED_FIELDS,
  type CanonicalField,
} from "@/lib/excel/normalize";

const MAX_ROWS = 5000;

const INTENT_ALIASES: Record<string, SearchIntent> = {
  informacional: "informacional",
  informativa: "informacional",
  informational: "informacional",
  comercial: "comercial",
  commercial: "comercial",
  transaccional: "transaccional",
  transactional: "transaccional",
  navegacional: "navegacional",
  navigational: "navegacional",
};

const CONTENT_TYPE_ALIASES: Record<string, ContentType> = {
  guia: "guia",
  guide: "guia",
  comparativa: "comparativa",
  comparison: "comparativa",
  "caso de uso": "caso_de_uso",
  "use case": "caso_de_uso",
  glosario: "glosario",
  glossary: "glosario",
  landing: "landing",
  "landing page": "landing",
  "blog post": "blog_post",
  blog: "blog_post",
  post: "blog_post",
  articulo: "blog_post",
};

const FUNNEL_ALIASES: Record<string, FunnelStage> = {
  tofu: "TOFU",
  mofu: "MOFU",
  bofu: "BOFU",
};

function cellToString(value: ExcelJS.CellValue): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") {
    if ("richText" in value && Array.isArray((value as { richText: { text: string }[] }).richText)) {
      return (value as { richText: { text: string }[] }).richText
        .map((t) => t.text)
        .join("");
    }
    if ("text" in value) return String((value as { text: unknown }).text ?? "");
    if ("result" in value) return String((value as { result: unknown }).result ?? "");
    if (value instanceof Date) return value.toISOString();
  }
  return String(value);
}

function splitList(raw: string): string[] {
  return raw
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Parses a number tolerating both "1,200.50" (US) and "1.200,50" (EU) styles. */
function parseNumber(raw: string): number | null {
  if (!raw) return null;
  let cleaned = raw.replace(/[^\d.,-]/g, "");
  if (!cleaned) return null;

  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");

  if (hasComma && hasDot) {
    // Whichever separator appears last is the decimal point; the other is thousands grouping.
    if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
      cleaned = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      cleaned = cleaned.replace(/,/g, "");
    }
  } else if (hasComma) {
    cleaned = /^-?\d{1,3}(,\d{3})+$/.test(cleaned) ? cleaned.replace(/,/g, "") : cleaned.replace(",", ".");
  } else if (hasDot) {
    if (/^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) cleaned = cleaned.replace(/\./g, "");
  }

  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function pushIssue(
  issues: RowValidationIssue[],
  rowNumber: number,
  field: string,
  message: string,
  severity: "error" | "warning" = "error"
) {
  issues.push({ rowNumber, field, message, severity });
}

/** Parses an uploaded .xlsx/.xls/.csv strategy file into normalized rows. */
export async function parseStrategyFile(
  buffer: ArrayBuffer,
  fileName: string
): Promise<ParsedStrategy> {
  const workbook = new ExcelJS.Workbook();
  const isCsv = /\.csv$/i.test(fileName);

  if (isCsv) {
    await workbook.csv.read(bufferToStream(buffer));
  } else {
    await workbook.xlsx.load(buffer);
  }

  const worksheet = workbook.worksheets[0];
  if (!worksheet) {
    return {
      fileName,
      detectedColumns: {},
      unmappedHeaders: [],
      rows: [],
      issues: [
        {
          rowNumber: 0,
          field: "archivo",
          message: "No se encontró ninguna hoja con datos en el archivo.",
          severity: "error",
        },
      ],
    };
  }

  const headerRow = worksheet.getRow(1);
  const rawHeaders: string[] = [];
  headerRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
    rawHeaders[colNumber - 1] = cellToString(cell.value);
  });

  const { mapping, unmappedHeaders } = matchHeaders(rawHeaders);
  const issues: RowValidationIssue[] = [];

  for (const field of REQUIRED_FIELDS) {
    if (!mapping[field]) {
      pushIssue(
        issues,
        0,
        field,
        `No se encontró la columna obligatoria "${field}" en el archivo. Revisa los encabezados o usa la plantilla de ejemplo.`,
        "error"
      );
    }
  }

  const colIndexByField = new Map<CanonicalField, number>();
  for (const [field, header] of Object.entries(mapping) as [
    CanonicalField,
    string
  ][]) {
    const idx = rawHeaders.findIndex((h) => h === header);
    if (idx >= 0) colIndexByField.set(field, idx + 1);
  }

  const rows: StrategyRow[] = [];
  const totalRows = Math.min(worksheet.rowCount, MAX_ROWS + 1);

  for (let r = 2; r <= totalRows; r++) {
    const row = worksheet.getRow(r);
    if (row.actualCellCount === 0) continue;

    const get = (field: CanonicalField): string => {
      const idx = colIndexByField.get(field);
      if (!idx) return "";
      return cellToString(row.getCell(idx).value).trim();
    };

    const keywordPrincipal = get("keywordPrincipal");
    const cluster = get("cluster");
    const idioma = get("idioma").toLowerCase();
    const empresaMarca = get("empresaMarca");
    const rawIntent = normalizeHeader(get("intencionBusqueda"));
    const rawContentType = normalizeHeader(get("tipoContenido"));
    const rawFunnel = normalizeHeader(get("etapaFunnel"));

    // Skip fully blank rows (all required fields empty) without flagging.
    if (!keywordPrincipal && !cluster && !idioma && !empresaMarca) continue;

    let rowHasError = false;

    if (!keywordPrincipal) {
      pushIssue(issues, r, "keyword_principal", "Falta la keyword principal.");
      rowHasError = true;
    }
    if (!cluster) {
      pushIssue(issues, r, "cluster", "Falta el cluster/pillar.");
      rowHasError = true;
    }
    if (!idioma) {
      pushIssue(issues, r, "idioma", "Falta el idioma (ej. es, en).");
      rowHasError = true;
    }
    if (!empresaMarca) {
      pushIssue(issues, r, "empresa_marca", "Falta la empresa/marca.");
      rowHasError = true;
    }

    const intencionBusqueda = INTENT_ALIASES[rawIntent];
    if (!intencionBusqueda) {
      pushIssue(
        issues,
        r,
        "intencion_busqueda",
        `Intención de búsqueda "${get(
          "intencionBusqueda"
        )}" no reconocida (usar informacional/comercial/transaccional/navegacional).`
      );
      rowHasError = true;
    }

    const tipoContenido = CONTENT_TYPE_ALIASES[rawContentType];
    if (!tipoContenido) {
      pushIssue(
        issues,
        r,
        "tipo_contenido",
        `Tipo de contenido "${get(
          "tipoContenido"
        )}" no reconocido (guía/comparativa/caso de uso/glosario/landing/blog post).`
      );
      rowHasError = true;
    }

    const etapaFunnel = rawFunnel ? FUNNEL_ALIASES[rawFunnel] ?? null : null;
    if (rawFunnel && !etapaFunnel) {
      pushIssue(
        issues,
        r,
        "etapa_funnel",
        `Etapa de funnel "${get("etapaFunnel")}" no reconocida (TOFU/MOFU/BOFU), se ignorará.`,
        "warning"
      );
    }

    if (rowHasError) continue;

    rows.push({
      rowNumber: r,
      keywordPrincipal,
      keywordsSecundarias: splitList(get("keywordsSecundarias")),
      cluster,
      intencionBusqueda: intencionBusqueda!,
      idioma,
      volumenBusqueda: parseNumber(get("volumenBusqueda")),
      dificultad: parseNumber(get("dificultad")),
      urlObjetivo: get("urlObjetivo") || null,
      tipoContenido: tipoContenido!,
      empresaMarca,
      etapaFunnel,
      ctaObjetivo: get("ctaObjetivo") || null,
      enlazadoInterno: splitList(get("enlazadoInterno")),
      longitudObjetivo: parseNumber(get("longitudObjetivo")),
      notasEstrategicas: get("notasEstrategicas") || null,
    });
  }

  if (worksheet.rowCount > MAX_ROWS + 1) {
    pushIssue(
      issues,
      0,
      "archivo",
      `El archivo tiene más de ${MAX_ROWS} filas; solo se procesarán las primeras ${MAX_ROWS}.`,
      "warning"
    );
  }

  const detectedColumns: Record<string, string> = {};
  for (const [field, header] of Object.entries(mapping)) {
    detectedColumns[field] = header as string;
  }

  return { fileName, detectedColumns, unmappedHeaders, rows, issues };
}

function bufferToStream(buffer: ArrayBuffer) {
  return Readable.from(Buffer.from(buffer));
}
