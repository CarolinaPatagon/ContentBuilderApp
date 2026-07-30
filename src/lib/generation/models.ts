// Model choices exposed in the UI + pricing used by the cost estimator.
// Pricing is per million tokens (USD), current non-introductory API rates.

export interface ModelOption {
  id: string;
  label: string;
  description: string;
  inputPricePerMTok: number;
  outputPricePerMTok: number;
}

export const MODEL_OPTIONS: ModelOption[] = [
  {
    id: "claude-sonnet-5",
    label: "Claude Sonnet 5 (recomendado)",
    description: "Mejor equilibrio de calidad y coste para generación de contenido.",
    inputPricePerMTok: 3.0,
    outputPricePerMTok: 15.0,
  },
  {
    id: "claude-haiku-4-5",
    label: "Claude Haiku 4.5 (rápido/económico)",
    description: "Más barato y rápido; usar para borradores masivos de bajo riesgo.",
    inputPricePerMTok: 1.0,
    outputPricePerMTok: 5.0,
  },
];

export const DEFAULT_MODEL_ID =
  process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

export function getModelOption(modelId: string): ModelOption {
  return (
    MODEL_OPTIONS.find((m) => m.id === modelId) ?? MODEL_OPTIONS[0]
  );
}
