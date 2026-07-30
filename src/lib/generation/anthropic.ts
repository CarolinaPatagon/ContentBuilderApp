import "server-only";

import Anthropic from "@anthropic-ai/sdk";

let cached: Anthropic | null = null;

export function getAnthropicClient(): Anthropic {
  if (cached) return cached;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Falta ANTHROPIC_API_KEY. Configura la variable de entorno con tu API key de Anthropic (ver .env.example)."
    );
  }

  cached = new Anthropic({ apiKey });
  return cached;
}
