import { z } from "zod";
import { defineSkill } from "../types";
import { metricsInput, meta } from "../shared";

export const growthReporter = defineSkill({
  id: "growth-reporter",
  version: "1.0.0",
  name: "Growth Reporter",
  nameAr: "كاتب تقارير النمو",
  category: "analytics",
  description: {
    ar: "يكتب التقرير الأسبوعي والنهائي للعميل من الأرقام الحقيقية ونتائج المهارات، مع ما تم وما يلي.",
    en: "Writes the weekly and final client report from real numbers and skill results: what happened and what's next.",
  },
  input: metricsInput.extend({ kind: z.enum(["weekly", "final"]), completedWork: z.array(z.string()), approvalsPending: z.number().int().nonnegative(), locale: z.enum(["ar", "en"]).default("ar") }),
  steps: [
    "جمع الأرقام بمصادرها",
    "تلخيص ما تم إنجازه",
    "إبراز الأهم من الأرقام دون مبالغة",
    "تحديد الخطوات القادمة وما ينتظر العميل",
  ],
  instructions: `Write a {kind} report in {locale} for a store owner: plain language, short. Sections: summary, numbers (each with source and period), what we did, what we learned, next steps, what we need from you. If data sources are not connected, say so plainly instead of showing numbers. Use ONLY the metrics provided; every number you output must be computed from them and keep its source. If a needed metric is missing, return null and list it in missingData. Never estimate or fill gaps.`,
  output: z.object({ title: z.string(), summary: z.string(), numbers: z.array(z.object({ label: z.string(), value: z.number().nullable(), source: z.string(), period: z.string() })), done: z.array(z.string()), learned: z.array(z.string()), next: z.array(z.string()), needFromClient: z.array(z.string()), ...meta }),
  outputFormat: "تقرير: ملخص، أرقام بمصادرها، ما تم، ما تعلمناه، الخطوات القادمة، المطلوب من العميل.",
  quality: [
    "كل رقم بمصدر وفترة",
    "لغة بسيطة",
    "لا مبالغة ولا أرقام مقدرة",
  ],
  errors: [
    { when: "لا مقاييس", then: "تقرير بدون قسم الأرقام مع توضيح السبب" },
  ],
  collaborators: ["sales-analytics", "roas-analyst", "conversion-tracker"],
  approval: null,
  dataSources: ["store", "ad_platform", "analytics"],
});
