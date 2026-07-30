import ExcelJS from "exceljs";

const COLUMNS: { header: string; key: string; width: number; required: boolean; help: string }[] = [
  {
    header: "keyword_principal",
    key: "keyword_principal",
    width: 28,
    required: true,
    help: "Keyword objetivo primaria del artículo.",
  },
  {
    header: "keywords_secundarias",
    key: "keywords_secundarias",
    width: 30,
    required: false,
    help: "Lista separada por comas.",
  },
  {
    header: "cluster",
    key: "cluster",
    width: 22,
    required: true,
    help: "Cluster/pillar temático (arquitectura topical).",
  },
  {
    header: "intencion_busqueda",
    key: "intencion_busqueda",
    width: 18,
    required: true,
    help: "informacional / comercial / transaccional / navegacional",
  },
  {
    header: "idioma",
    key: "idioma",
    width: 10,
    required: true,
    help: "Código ISO: es, en, ...",
  },
  {
    header: "volumen_busqueda",
    key: "volumen_busqueda",
    width: 16,
    required: false,
    help: "Volumen mensual estimado.",
  },
  {
    header: "dificultad",
    key: "dificultad",
    width: 12,
    required: false,
    help: "Keyword difficulty (0-100).",
  },
  {
    header: "url_objetivo",
    key: "url_objetivo",
    width: 26,
    required: false,
    help: "Slug/URL donde se publicará.",
  },
  {
    header: "tipo_contenido",
    key: "tipo_contenido",
    width: 16,
    required: true,
    help: "guía / comparativa / caso de uso / glosario / landing / blog post",
  },
  {
    header: "empresa_marca",
    key: "empresa_marca",
    width: 16,
    required: true,
    help: "Marca/cliente (multi-tenant).",
  },
  {
    header: "etapa_funnel",
    key: "etapa_funnel",
    width: 14,
    required: false,
    help: "TOFU / MOFU / BOFU",
  },
  {
    header: "cta_objetivo",
    key: "cta_objetivo",
    width: 24,
    required: false,
    help: "Acción de conversión buscada.",
  },
  {
    header: "enlazado_interno",
    key: "enlazado_interno",
    width: 30,
    required: false,
    help: "URLs internas sugeridas, separadas por comas.",
  },
  {
    header: "longitud_objetivo",
    key: "longitud_objetivo",
    width: 18,
    required: false,
    help: "Palabras aproximadas (por defecto 800-1500).",
  },
  {
    header: "notas_estrategicas",
    key: "notas_estrategicas",
    width: 40,
    required: false,
    help: "Instrucciones libres del estratega SEO.",
  },
];

const EXAMPLE_ROWS = [
  {
    keyword_principal: "software de gestión documental",
    keywords_secundarias: "gestor documental, DMS, digitalización de documentos",
    cluster: "Gestión documental",
    intencion_busqueda: "informacional",
    idioma: "es",
    volumen_busqueda: 1200,
    dificultad: 35,
    url_objetivo: "/blog/software-gestion-documental",
    tipo_contenido: "guia",
    empresa_marca: "CADIS",
    etapa_funnel: "TOFU",
    cta_objetivo: "Descargar guía / solicitar demo",
    enlazado_interno: "/producto/gestion-documental, /precios",
    longitud_objetivo: 1400,
    notas_estrategicas: "Mencionar cumplimiento normativo (RGPD) y casos B2B.",
  },
  {
    keyword_principal: "CADIS vs SharePoint",
    keywords_secundarias: "alternativa a sharepoint, comparativa DMS",
    cluster: "Gestión documental",
    intencion_busqueda: "comercial",
    idioma: "es",
    volumen_busqueda: 300,
    dificultad: 20,
    url_objetivo: "/comparativas/cadis-vs-sharepoint",
    tipo_contenido: "comparativa",
    empresa_marca: "CADIS",
    etapa_funnel: "MOFU",
    cta_objetivo: "Solicitar demo",
    enlazado_interno: "/precios, /casos-de-exito",
    longitud_objetivo: 1200,
    notas_estrategicas: "Incluir tabla comparativa de funcionalidades y precio.",
  },
  {
    keyword_principal: "what is contract lifecycle management",
    keywords_secundarias: "CLM software, contract automation",
    cluster: "Contract Management",
    intencion_busqueda: "informacional",
    idioma: "en",
    volumen_busqueda: 2400,
    dificultad: 42,
    url_objetivo: "/en/blog/what-is-contract-lifecycle-management",
    tipo_contenido: "glosario",
    empresa_marca: "FINARTIS",
    etapa_funnel: "TOFU",
    cta_objetivo: "Book a demo",
    enlazado_interno: "/en/product/clm, /en/pricing",
    longitud_objetivo: 900,
    notas_estrategicas: "Definición citable en la primera frase para AI Overviews.",
  },
];

/** Builds the downloadable example .xlsx strategy template as a Buffer. */
export async function buildStrategyTemplate(): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Generador Masivo de Artículos SEO";
  workbook.created = new Date(0);

  const sheet = workbook.addWorksheet("Estrategia");
  sheet.columns = COLUMNS.map((c) => ({ header: c.header, key: c.key, width: c.width }));

  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true };
  headerRow.eachCell((cell, colNumber) => {
    const col = COLUMNS[colNumber - 1];
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: col?.required ? "FFDCEEFF" : "FFF3F4F6" },
    };
    if (col) {
      cell.note = `${col.required ? "Obligatorio. " : "Opcional. "}${col.help}`;
    }
  });

  for (const row of EXAMPLE_ROWS) {
    sheet.addRow(row);
  }

  const instructions = workbook.addWorksheet("Instrucciones");
  instructions.columns = [
    { header: "Columna", key: "col", width: 24 },
    { header: "Obligatorio", key: "req", width: 14 },
    { header: "Descripción", key: "desc", width: 70 },
  ];
  instructions.getRow(1).font = { bold: true };
  for (const c of COLUMNS) {
    instructions.addRow({ col: c.header, req: c.required ? "Sí" : "No", desc: c.help });
  }
  instructions.addRow({});
  instructions.addRow({
    col: "Nota",
    req: "",
    desc:
      "Los encabezados admiten variaciones (mayúsculas, acentos, inglés/español, espacios o guiones bajos): la app los detecta automáticamente. No borres la fila de encabezados.",
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}
