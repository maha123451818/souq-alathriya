import { z } from "zod";

/** Business context every skill receives (filled from the organization record). */
export const businessContext = z.object({
  businessName: z.string().min(1),
  industry: z.string().min(1),
  locale: z.enum(["ar", "en"]).default("ar"),
  market: z.string().default("Saudi Arabia"),
  products: z
    .array(z.object({ name: z.string(), price: z.number().nonnegative(), url: z.string().optional(), category: z.string().optional() }))
    .default([]),
  audience: z.string().optional(),
  channels: z.array(z.string()).default([]),
  goals: z.string().optional(),
});

/** A measured value always travels with where it came from. */
export const sourcedMetric = z.object({
  name: z.string(),
  value: z.number(),
  unit: z.string().optional(),
  source: z.enum(["store", "ad_platform", "analytics", "crm", "client_input"]),
  period: z.string(),
});

export const metricsInput = z.object({
  metrics: z.array(sourcedMetric),
  periodLabel: z.string(),
});

export const priority = z.enum(["high", "medium", "low"]);

export const finding = z.object({
  title: z.string(),
  detail: z.string(),
  evidence: z.string().describe("What the finding is based on: a quote, URL or input field. Never invented."),
  priority,
});

export const recommendation = z.object({
  action: z.string(),
  why: z.string(),
  effort: z.enum(["low", "medium", "high"]),
  expectedImpact: z.string().describe("Qualitative. No invented percentages."),
});

/** Every output carries these, so reviewers see what the model was unsure of. */
export const meta = {
  assumptions: z.array(z.string()).describe("Anything assumed because the input did not say it."),
  missingData: z.array(z.string()).describe("Data that would change the answer if provided."),
};

/** Text variants for ads/messages. */
export const copyVariant = z.object({
  angle: z.string(),
  text: z.string(),
  characterCount: z.number(),
});
