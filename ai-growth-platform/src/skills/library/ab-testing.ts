import { z } from "zod";
import { defineSkill } from "../types";
import { meta } from "../shared";

export const abTesting = defineSkill({
  id: "ab-testing",
  version: "1.0.0",
  name: "A/B Testing",
  nameAr: "اختبارات A/B",
  category: "conversion",
  description: {
    ar: "يصمم اختبارات A/B ويحسب حجم العينة، ويقرأ النتائج بعد انتهائها دون إعلان فائز قبل الدلالة.",
    en: "Designs A/B tests with sample sizes and reads finished results without calling winners early.",
  },
  input: z.object({ mode: z.enum(["design", "analyse"]), hypothesis: z.string(), baselineRate: z.number().min(0).max(1).optional(), minDetectableLift: z.number().min(0.01).max(1).optional(), dailyTraffic: z.number().int().nonnegative().optional(), results: z.array(z.object({ variant: z.string(), visitors: z.number().int().nonnegative(), conversions: z.number().int().nonnegative(), source: z.enum(["store", "analytics", "ad_platform"]) })).optional(), locale: z.enum(["ar", "en"]).default("ar") }),
  steps: [
    "صياغة الفرضية والمقياس الأساسي",
    "حساب حجم العينة والمدة (وضع التصميم)",
    "حساب معدل التحويل والفرق والدلالة (وضع التحليل)",
    "إصدار قرار: فائز / لا فرق / استمر",
  ],
  instructions: `Design mode: give variants, primary metric, required sample per variant (two-proportion z-test, alpha 0.05, power 0.8; show the formula and numbers) and run time from dailyTraffic.
Analyse mode: compute conversion rates, relative lift and a two-sided p-value from the given counts. Declare a winner only if p < 0.05 AND the planned sample was reached; otherwise say "continue" or "no difference".`,
  output: z.object({ variants: z.array(z.string()), primaryMetric: z.string(), samplePerVariant: z.number().nullable(), estimatedDays: z.number().nullable(), analysis: z.object({ rates: z.array(z.object({ variant: z.string(), rate: z.number() })), relativeLift: z.number(), pValue: z.number(), decision: z.enum(["winner", "no_difference", "continue"]), winner: z.string().nullable() }).nullable(), math: z.string(), ...meta }),
  outputFormat: "المتغيرات، المقياس، حجم العينة والمدة، وتحليل بالدلالة الإحصائية مع القرار.",
  quality: [
    "الحسابات معروضة وصحيحة",
    "لا فائز قبل الدلالة وحجم العينة",
    "المقياس واحد واضح",
  ],
  errors: [
    { when: "وضع التحليل بدون نتائج", then: "يرفض ويطلب النتائج" },
    { when: "حركة يومية صفر", then: "يعيد estimatedDays = null" },
  ],
  collaborators: ["cro-analyst", "ad-copywriter", "product-page-optimizer"],
  approval: null,
  dataSources: ["store", "analytics", "ad_platform"],
});
