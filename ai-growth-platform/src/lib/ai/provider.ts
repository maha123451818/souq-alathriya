import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";

/**
 * The only place that talks to the AI model. Runs on the server; the key is read
 * from AI_API_KEY and never reaches the browser (no NEXT_PUBLIC_ prefix).
 */
export const AI_MODEL = process.env.AI_MODEL || "claude-opus-5-5";

export function isAIConfigured() {
  return Boolean(process.env.AI_API_KEY);
}

let client: Anthropic | null = null;
function getClient() {
  if (!client) client = new Anthropic({ apiKey: process.env.AI_API_KEY, maxRetries: 2, timeout: 5 * 60_000 });
  return client;
}

export type GenerateResult<T> =
  | { ok: true; data: T; model: string; tokensIn: number; tokensOut: number }
  | { ok: false; code: "ai_not_configured" | "refused" | "invalid_output" | "rate_limited" | "provider_error"; message: string };

export async function generateStructured<S extends z.ZodType>(opts: {
  system: string;
  prompt: string;
  schema: S;
  effort?: "low" | "medium" | "high";
}): Promise<GenerateResult<z.infer<S>>> {
  if (!isAIConfigured()) return { ok: false, code: "ai_not_configured", message: "AI_API_KEY is not set on the server." };
  try {
    const response = await getClient().beta.messages.parse({
      model: AI_MODEL,
      max_tokens: 16000,
      // If the model declines on policy grounds, the API retries on a fallback model in the same call.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: opts.system,
      messages: [{ role: "user", content: opts.prompt }],
      output_config: { effort: opts.effort ?? "high", format: betaZodOutputFormat(opts.schema) },
    });
    if (response.stop_reason === "refusal") return { ok: false, code: "refused", message: "The model declined this request." };
    if (response.parsed_output == null) return { ok: false, code: "invalid_output", message: `Output did not match the schema (stop: ${response.stop_reason}).` };
    return { ok: true, data: response.parsed_output as z.infer<S>, model: response.model, tokensIn: response.usage.input_tokens, tokensOut: response.usage.output_tokens };
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return { ok: false, code: "rate_limited", message: "Rate limited by the AI provider." };
    if (error instanceof Anthropic.APIError) return { ok: false, code: "provider_error", message: `AI provider error ${error.status ?? ""}`.trim() };
    return { ok: false, code: "provider_error", message: error instanceof Error ? error.message : "Unknown error" };
  }
}
