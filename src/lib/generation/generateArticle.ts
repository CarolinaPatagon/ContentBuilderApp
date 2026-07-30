import "server-only";

import type Anthropic from "@anthropic-ai/sdk";

import { getAnthropicClient } from "@/lib/generation/anthropic";
import { computeChecklist } from "@/lib/generation/checklist";
import { DEFAULT_MODEL_ID } from "@/lib/generation/models";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/generation/prompts";
import { buildJsonLd } from "@/lib/generation/schemaOrg";
import type { ArticleGenerationResult } from "@/lib/supabase/repository";
import type { StrategyRow } from "@/lib/types";

const EMIT_ARTICLE_TOOL: Anthropic.Tool = {
  name: "emit_article",
  description:
    "Emite el artículo generado junto con todos sus metadatos SEO/AI-SEO y un checklist de calidad honesto.",
  input_schema: {
    type: "object",
    properties: {
      titleH1: { type: "string", description: "H1 del artículo (no incluir en el cuerpo Markdown)." },
      contentMarkdown: {
        type: "string",
        description:
          "Cuerpo del artículo en Markdown (H2/H3, tablas, listas), sin el H1 ni la sección de FAQ (la FAQ va en su propio campo).",
      },
      faq: {
        type: "array",
        description: "Preguntas frecuentes en formato pregunta/respuesta corta y autocontenida, ideal para AI SEO.",
        items: {
          type: "object",
          properties: {
            question: { type: "string" },
            answer: { type: "string" },
          },
          required: ["question", "answer"],
        },
      },
      metadata: {
        type: "object",
        properties: {
          title: { type: "string", description: "SEO title, idealmente <=60 caracteres." },
          metaDescription: { type: "string", description: "Meta description con CTA, idealmente <=155 caracteres." },
          slug: { type: "string", description: "Slug sugerido en minúsculas y guiones." },
          ogTitle: { type: "string" },
          ogDescription: { type: "string" },
          ogImageAlt: { type: "string" },
          imageAltSuggestions: {
            type: "array",
            items: { type: "string" },
            description: "2-3 sugerencias de alt text para imágenes del artículo.",
          },
          tags: {
            type: "array",
            items: { type: "string" },
            description: "Etiquetas/categorías sugeridas para el CMS.",
          },
        },
        required: ["title", "metaDescription", "slug", "ogTitle", "ogDescription", "ogImageAlt", "imageAltSuggestions", "tags"],
      },
      selfChecklist: {
        type: "object",
        properties: {
          hasDirectAnswerIntro: {
            type: "boolean",
            description: "¿La introducción responde la intención de búsqueda en las primeras líneas de forma autocontenida?",
          },
          searchIntentConfidence: {
            type: "number",
            description: "Confianza (0-100) de que el artículo responde bien la intención de búsqueda declarada.",
          },
          ctaPlacementSuggestion: { type: "string", description: "Dónde colocar el CTA y por qué." },
          socialProofSuggestion: { type: "string", description: "Qué prueba social añadiría un editor humano." },
          notes: {
            type: "array",
            items: { type: "string" },
            description: "Notas honestas sobre limitaciones o puntos a revisar del borrador.",
          },
        },
        required: ["hasDirectAnswerIntro", "searchIntentConfidence", "ctaPlacementSuggestion", "socialProofSuggestion", "notes"],
      },
    },
    required: ["titleH1", "contentMarkdown", "faq", "metadata", "selfChecklist"],
  },
};

interface RawArticleDraft {
  titleH1: string;
  contentMarkdown: string;
  faq: { question: string; answer: string }[];
  metadata: {
    title: string;
    metaDescription: string;
    slug: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt: string;
    imageAltSuggestions: string[];
    tags: string[];
  };
  selfChecklist: {
    hasDirectAnswerIntro: boolean;
    searchIntentConfidence: number;
    ctaPlacementSuggestion: string;
    socialProofSuggestion: string;
    notes: string[];
  };
}

export interface GenerateArticleOptions {
  model?: string;
  siteUrl?: string;
}

/** Generates a single article (content + metadata + schema + checklist) for one strategy row. */
export async function generateArticle(
  row: StrategyRow,
  options: GenerateArticleOptions = {}
): Promise<ArticleGenerationResult> {
  const client = getAnthropicClient();
  const model = options.model || DEFAULT_MODEL_ID;

  const response = await client.messages.create({
    model,
    max_tokens: 8192,
    output_config: { effort: "medium" },
    system: buildSystemPrompt(row),
    messages: [{ role: "user", content: buildUserPrompt(row) }],
    tools: [EMIT_ARTICLE_TOOL],
    tool_choice: { type: "tool", name: "emit_article" },
  });

  if (response.stop_reason === "refusal") {
    throw new Error(
      "La generación fue rechazada por los filtros de seguridad del modelo. Revisa la keyword/notas estratégicas de esta fila."
    );
  }

  const toolUse = response.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
  );

  if (!toolUse) {
    throw new Error("El modelo no devolvió el artículo en el formato esperado (sin tool_use).");
  }

  const draft = toolUse.input as RawArticleDraft;

  const jsonLd = buildJsonLd({
    row,
    titleH1: draft.titleH1,
    metadata: { title: draft.metadata.title, metaDescription: draft.metadata.metaDescription, canonicalUrl: row.urlObjetivo },
    faq: draft.faq,
    siteUrl: options.siteUrl,
  });

  const checklist = computeChecklist(
    row,
    draft.titleH1,
    draft.metadata.title,
    draft.contentMarkdown,
    draft.faq,
    draft.selfChecklist
  );

  return {
    titleH1: draft.titleH1,
    contentMarkdown: draft.contentMarkdown,
    faq: draft.faq,
    metadata: {
      title: draft.metadata.title,
      metaDescription: draft.metadata.metaDescription,
      slug: draft.metadata.slug,
      ogTitle: draft.metadata.ogTitle,
      ogDescription: draft.metadata.ogDescription,
      ogImageAlt: draft.metadata.ogImageAlt,
      canonicalUrl: row.urlObjetivo,
      imageAltSuggestions: draft.metadata.imageAltSuggestions,
      tags: draft.metadata.tags,
      jsonLd,
    },
    checklist,
    model,
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  };
}
