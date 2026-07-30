import "server-only";

import { getAnthropicClient } from "@/lib/generation/anthropic";
import { getModelOption } from "@/lib/generation/models";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/generation/prompts";
import type { CostEstimate, StrategyRow } from "@/lib/types";

// Words -> tokens is workload-dependent; ~1.3 tokens/word is a reasonable
// planning number for Spanish/English marketing prose (never used for billing,
// only to show the user a before-you-launch estimate).
const TOKENS_PER_WORD = 1.3;
// Metadata, FAQ, schema JSON-LD and the checklist add a roughly fixed overhead
// on top of the body word count.
const OUTPUT_OVERHEAD_TOKENS = 700;

/** Estimates token usage and cost for a batch before launching it. */
export async function estimateBatchCost(
  rows: StrategyRow[],
  modelId: string
): Promise<CostEstimate> {
  const model = getModelOption(modelId);

  let estimatedInputTokens = 0;
  if (rows.length > 0) {
    const client = getAnthropicClient();
    const sample = rows[0];
    try {
      const counted = await client.messages.countTokens({
        model: modelId,
        system: buildSystemPrompt(sample),
        messages: [{ role: "user", content: buildUserPrompt(sample) }],
      });
      estimatedInputTokens = counted.input_tokens * rows.length;
    } catch {
      // Fall back to a character-based approximation if count_tokens fails
      // (e.g. missing API key at estimate time).
      const approxCharsPerRow =
        buildSystemPrompt(sample).length + buildUserPrompt(sample).length;
      estimatedInputTokens = Math.round((approxCharsPerRow / 4) * rows.length);
    }
  }

  const estimatedOutputTokens = rows.reduce((sum, row) => {
    const words = row.longitudObjetivo ?? 1200;
    return sum + Math.round(words * TOKENS_PER_WORD) + OUTPUT_OVERHEAD_TOKENS;
  }, 0);

  const estimatedTotalTokens = estimatedInputTokens + estimatedOutputTokens;
  const estimatedCostUsd =
    (estimatedInputTokens / 1_000_000) * model.inputPricePerMTok +
    (estimatedOutputTokens / 1_000_000) * model.outputPricePerMTok;

  return {
    rowCount: rows.length,
    estimatedInputTokens,
    estimatedOutputTokens,
    estimatedTotalTokens,
    estimatedCostUsd: Math.round(estimatedCostUsd * 100) / 100,
    model: modelId,
  };
}
