import type { ContentType, StrategyRow } from "@/lib/types";

const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  guia: "guía práctica en profundidad",
  comparativa: "comparativa/versus",
  caso_de_uso: "caso de uso / historia de cliente",
  glosario: "artículo de glosario (definición + contexto)",
  landing: "landing page orientada a conversión",
  blog_post: "artículo de blog",
};

const CONTENT_TYPE_INSTRUCTIONS: Record<ContentType, string> = {
  guia: `- Estructura la guía en pasos o secciones lógicas que lleven al lector de "qué es" a "cómo hacerlo".
- Incluye al menos un ejemplo concreto o mini-caso por sección relevante.
- Cierra con un resumen accionable (checklist o pasos siguientes).`,
  comparativa: `- Incluye SIEMPRE al menos una tabla comparativa en Markdown con las opciones/criterios clave (los LLMs y featured snippets extraen muy bien datos tabulares).
- Sé objetivo: reconoce fortalezas reales de las alternativas antes de argumentar por qué la marca es la mejor opción para el caso de uso descrito.
- Incluye una sección "¿Cuándo elegir cada opción?".`,
  caso_de_uso: `- Estructura como narrativa: contexto/problema -> solución aplicada -> resultado medible.
- Incluye cifras o métricas de resultado siempre que sea razonable inferirlas del contexto (o usa rangos realistas marcados como ejemplo ilustrativo).
- Evita inventar nombres de clientes reales; usa descripciones de tipo de empresa (ej. "una aseguradora mediana europea").`,
  glosario: `- Empieza con una definición autocontenida de una frase ("X es...") que responda la pregunta sin necesitar contexto adicional (crítico para AI Overviews).
- Añade secciones de contexto: por qué importa, cómo se relaciona con conceptos vecinos, ejemplo de uso.
- Ideal para tabla de "términos relacionados".`,
  landing: `- Prioriza la jerarquía de conversión: propuesta de valor arriba, prueba social, objeciones, CTA repetido.
- Mantén los párrafos muy cortos (2-3 líneas) y usa bullets densos en información.
- Todo el copy debe orientarse a la acción definida en cta_objetivo.`,
  blog_post: `- Estructura estándar de blog SEO: introducción que responde la intención, cuerpo con H2/H3, conclusión con CTA.
- Aporta un punto de vista o ángulo claro, no solo información genérica.`,
};

const INTENT_GUIDANCE: Record<string, string> = {
  informacional: "El lector busca entender un concepto o aprender algo. Prioriza claridad y autoridad sobre venta directa.",
  comercial: "El lector está comparando opciones antes de decidir. Incluye comparativas, diferenciadores y prueba social.",
  transaccional: "El lector está listo para actuar. Prioriza CTAs claros, reducción de fricción y objeciones resueltas.",
  navegacional: "El lector busca una marca/producto específico. Asegura que la marca aparezca de forma prominente y natural.",
};

function languageName(iso: string): string {
  const map: Record<string, string> = {
    es: "español",
    en: "inglés",
    fr: "francés",
    pt: "portugués",
    de: "alemán",
    it: "italiano",
  };
  return map[iso.toLowerCase()] ?? iso;
}

export function buildSystemPrompt(row: StrategyRow): string {
  const lang = languageName(row.idioma);
  return `Eres un redactor SEO senior y estratega de contenido especializado en SaaS B2B, escribiendo para la marca "${row.empresaMarca}".

Escribes NATIVAMENTE en ${lang} (código ISO "${row.idioma}") — piensas y redactas directamente en ese idioma, nunca traduces literalmente desde otro idioma. Usa expresiones, referencias culturales y convenciones naturales de ese idioma/mercado.

Tu contenido debe cumplir SIMULTÁNEAMENTE tres objetivos:

1. SEO tradicional: estructura H1/H2/H3 coherente con arquitectura topical (cluster/pillar), densidad natural de keyword, longitud adecuada, enlazado interno.

2. AI SEO / GEO (optimización para ser citado por LLMs como ChatGPT, Perplexity, Gemini, AI Overviews de Google):
   - Cada sección clave empieza con una respuesta o definición directa y autocontenida ("X es...", "La respuesta corta es...") que un LLM pueda citar sin contexto previo.
   - Incluye datos, cifras o comparativas verificables; cuando cites una cifra que no puedas verificar, indícalo como estimación razonable, nunca la inventes como si fuera un dato de fuente externa real.
   - Usa tablas Markdown para cualquier comparativa o listado de datos estructurados.
   - Menciona la marca "${row.empresaMarca}" de forma natural y repetida (refuerza la asociación entidad-marca en knowledge graphs) sin sobre-optimizar hasta sonar forzado.
   - Cierra con una sección de FAQ en formato pregunta/respuesta corta y autocontenida.

3. Conversión: guía al lector hacia la acción definida, con enlazado interno natural y CTAs alineados a la etapa del funnel.

Reglas de formato:
- Devuelve el contenido del cuerpo en Markdown (headers con #/##/###, tablas con sintaxis Markdown, listas con -).
- No incluyas el H1 dentro del cuerpo Markdown; el H1 va en un campo separado.
- No inventes cifras de terceros presentándolas como hechos verificados; sé honesto sobre qué es estimación.
- Aplica E-E-A-T: muestra experiencia y criterio, no solo información genérica de relleno.`;
}

export function buildUserPrompt(row: StrategyRow): string {
  const intentGuidance = INTENT_GUIDANCE[row.intencionBusqueda] ?? "";
  const typeLabel = CONTENT_TYPE_LABELS[row.tipoContenido];
  const typeInstructions = CONTENT_TYPE_INSTRUCTIONS[row.tipoContenido];
  const targetLength = row.longitudObjetivo ?? 1200;

  const lines: string[] = [
    `Genera un ${typeLabel} sobre la keyword principal: "${row.keywordPrincipal}".`,
    "",
    `Cluster/pillar temático: ${row.cluster}`,
    `Intención de búsqueda: ${row.intencionBusqueda}. ${intentGuidance}`,
    `Etapa del funnel: ${row.etapaFunnel ?? "no especificada"}`,
    `Longitud objetivo del cuerpo: ~${targetLength} palabras.`,
  ];

  if (row.keywordsSecundarias.length > 0) {
    lines.push(`Keywords secundarias a integrar de forma natural: ${row.keywordsSecundarias.join(", ")}`);
  }
  if (row.ctaObjetivo) {
    lines.push(`CTA objetivo (acción de conversión buscada): ${row.ctaObjetivo}`);
  }
  if (row.enlazadoInterno.length > 0) {
    lines.push(
      `Enlaces internos sugeridos a incorporar de forma natural en el texto (usa el formato Markdown [texto ancla](url)): ${row.enlazadoInterno.join(", ")}`
    );
  }
  if (row.urlObjetivo) {
    lines.push(`URL objetivo donde se publicará (úsala como referencia de canonical/slug): ${row.urlObjetivo}`);
  }
  if (row.notasEstrategicas) {
    lines.push(`Instrucciones estratégicas adicionales del equipo SEO: ${row.notasEstrategicas}`);
  }

  lines.push("", `Instrucciones específicas para este tipo de contenido (${row.tipoContenido}):`, typeInstructions);

  lines.push(
    "",
    "Genera también todos los metadatos SEO/AI-SEO y un checklist de calidad honesto sobre tu propio borrador, usando la herramienta `emit_article` proporcionada."
  );

  return lines.join("\n");
}
