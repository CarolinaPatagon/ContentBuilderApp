// Header normalization + fuzzy matching so uploaded spreadsheets don't need to
// match the canonical column names exactly (different casing, accents,
// underscores vs. spaces, English vs. Spanish headers, etc.).

import type { StrategyRow } from "@/lib/types";

export type CanonicalField = keyof Omit<StrategyRow, "rowNumber">;

export const REQUIRED_FIELDS: CanonicalField[] = [
  "keywordPrincipal",
  "cluster",
  "intencionBusqueda",
  "idioma",
  "tipoContenido",
  "empresaMarca",
];

/** Lowercase, strip accents, collapse separators to a single space. */
export function normalizeHeader(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[_/.-]+/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const ALIASES: Record<CanonicalField, string[]> = {
  keywordPrincipal: [
    "keyword principal",
    "keyword",
    "palabra clave",
    "palabra clave principal",
    "primary keyword",
    "main keyword",
    "target keyword",
  ],
  keywordsSecundarias: [
    "keywords secundarias",
    "keyword secundaria",
    "palabras clave secundarias",
    "secondary keywords",
    "secondary keyword",
  ],
  cluster: [
    "cluster",
    "pillar",
    "cluster pillar",
    "topic cluster",
    "tema",
    "arquitectura",
  ],
  intencionBusqueda: [
    "intencion busqueda",
    "intencion de busqueda",
    "search intent",
    "intencion",
    "intent",
  ],
  idioma: ["idioma", "language", "lang", "locale"],
  volumenBusqueda: [
    "volumen busqueda",
    "volumen de busqueda",
    "search volume",
    "volumen",
    "volume",
  ],
  dificultad: ["dificultad", "keyword difficulty", "kd", "difficulty"],
  urlObjetivo: [
    "url objetivo",
    "target url",
    "url",
    "slug objetivo",
    "slug",
  ],
  tipoContenido: ["tipo contenido", "tipo de contenido", "content type", "tipo"],
  empresaMarca: [
    "empresa marca",
    "empresa",
    "marca",
    "brand",
    "client",
    "cliente",
  ],
  etapaFunnel: ["etapa funnel", "funnel stage", "funnel", "etapa"],
  ctaObjetivo: ["cta objetivo", "cta", "call to action", "conversion goal"],
  enlazadoInterno: [
    "enlazado interno",
    "internal links",
    "internal linking",
    "links internos",
  ],
  longitudObjetivo: [
    "longitud objetivo",
    "word count",
    "longitud",
    "target length",
    "target word count",
  ],
  notasEstrategicas: [
    "notas estrategicas",
    "notes",
    "strategic notes",
    "notas",
    "instrucciones",
  ],
};

/** Precomputed normalized-alias -> canonical field lookup. */
const ALIAS_LOOKUP = new Map<string, CanonicalField>();
for (const [field, aliases] of Object.entries(ALIASES) as [
  CanonicalField,
  string[]
][]) {
  ALIAS_LOOKUP.set(normalizeHeader(field), field);
  for (const alias of aliases) {
    ALIAS_LOOKUP.set(normalizeHeader(alias), field);
  }
}

export interface HeaderMatchResult {
  /** canonical field -> original header text found in the file */
  mapping: Partial<Record<CanonicalField, string>>;
  unmappedHeaders: string[];
}

/** Matches raw spreadsheet headers to canonical fields, tolerating variation. */
export function matchHeaders(rawHeaders: string[]): HeaderMatchResult {
  const mapping: Partial<Record<CanonicalField, string>> = {};
  const unmappedHeaders: string[] = [];

  for (const raw of rawHeaders) {
    if (!raw || !raw.trim()) continue;
    const normalized = normalizeHeader(raw);

    let field = ALIAS_LOOKUP.get(normalized);

    if (!field) {
      // Fuzzy fallback: a normalized alias is a substring of the header or
      // vice versa (e.g. "keyword principal (obligatorio)").
      for (const [aliasNorm, aliasField] of ALIAS_LOOKUP.entries()) {
        if (normalized.includes(aliasNorm) || aliasNorm.includes(normalized)) {
          field = aliasField;
          break;
        }
      }
    }

    if (field && !mapping[field]) {
      mapping[field] = raw;
    } else if (!field) {
      unmappedHeaders.push(raw);
    }
  }

  return { mapping, unmappedHeaders };
}
