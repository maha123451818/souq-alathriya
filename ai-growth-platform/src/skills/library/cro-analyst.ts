import { z } from "zod";
import { defineSkill } from "../types";
import { metricsInput, meta, priority } from "../shared";

export const croAnalyst = defineSkill({
  id: "cro-analyst",
  version: "1.0.0",
  name: "CRO Analyst",
  nameAr: "محلل تحسين التحويل",
  category: "conversion",
  description: {
    ar: "يحلل قمع التحويل من بيانات حقيقية ويحدد أين يتسرب العملاء ويقترح تجارب لإصلاح ذلك.",
    en: "Analyses the real conversion funnel, finds where visitors drop and proposes experiments.",
  },
  input: metricsInput.extend({ funnel: z.array(z.object({ step: z.string(), count: z.number().int().nonnegative(), source: z.enum(["store", "analytics"]) })).min(2) }),
  steps: [
    "التحقق من اكتمال بيانات القمع ومصدرها",
    "حساب نسب الانتقال بين الخطوات",
    "تحديد أكبر نقطة تسرب",
    "ربط التسرب بأسباب محتملة",
    "اقتراح تجارب مرتبة",
  ],
  instructions: `You are a CRO analyst. Compute step-to-step conversion from the funnel counts exactly as given (show the math).
Identify the largest drop-off, list likely causes as hypotheses (not facts), and propose experiments with a primary metric each.
If counts are inconsistent (a later step larger than an earlier one), report it as a tracking issue instead of analysing.`,
  output: z.object({ steps: z.array(z.object({ from: z.string(), to: z.string(), rate: z.number() })), biggestDrop: z.string(), hypotheses: z.array(z.string()), experiments: z.array(z.object({ name: z.string(), change: z.string(), primaryMetric: z.string(), priority })), trackingIssues: z.array(z.string()), ...meta }),
  outputFormat: "نسب الانتقال المحسوبة، أكبر تسرب، فرضيات، تجارب مقترحة، ومشاكل التتبع.",
  quality: [
    "النسب محسوبة من الأرقام المدخلة فقط",
    "الفرضيات معلنة كفرضيات",
    "يكشف أخطاء التتبع",
  ],
  errors: [
    { when: "بيانات القمع غير متسقة", then: "يعيد trackingIssues ولا يحلل" },
    { when: "أقل من خطوتين", then: "يرفض الإدخال" },
  ],
  collaborators: ["ab-testing", "conversion-tracker", "store-auditor"],
  approval: null,
  dataSources: ["store", "analytics"],
});
