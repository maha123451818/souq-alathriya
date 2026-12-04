import { z } from "zod";
import { defineSkill } from "../types";
import { metricsInput, recommendation, meta } from "../shared";

export const salesAnalytics = defineSkill({
  id: "sales-analytics",
  version: "1.0.0",
  name: "Sales Analytics",
  nameAr: "تحليلات المبيعات",
  category: "analytics",
  description: {
    ar: "يحلل أرقام المبيعات الحقيقية (الطلبات، الإيرادات، متوسط السلة، المنتجات) ويستخرج الاتجاهات.",
    en: "Analyses real sales numbers (orders, revenue, AOV, products) and extracts trends.",
  },
  input: metricsInput,
  steps: [
    "التحقق من مصدر كل رقم",
    "حساب المؤشرات (متوسط السلة، النمو)",
    "تحديد المنتجات والقنوات الأفضل",
    "استخراج الاتجاهات",
    "توصيات",
  ],
  instructions: `You analyse sales performance for the period. Compute AOV = revenue / orders, period-over-period change where both periods exist, and rank products/channels. Use ONLY the metrics provided; every number you output must be computed from them and keep its source. If a needed metric is missing, return null and list it in missingData. Never estimate or fill gaps.`,
  output: z.object({ kpis: z.array(z.object({ name: z.string(), value: z.number().nullable(), source: z.string(), formula: z.string() })), trends: z.array(z.string()), topProducts: z.array(z.string()), recommendations: z.array(recommendation), ...meta }),
  outputFormat: "مؤشرات بالمصدر والمعادلة، اتجاهات، أفضل المنتجات، وتوصيات.",
  quality: [
    "كل رقم له مصدر ومعادلة",
    "لا أرقام مقدّرة",
    "null عند غياب البيانات",
  ],
  errors: [
    { when: "لا توجد مقاييس", then: "يعيد kpis فارغة وmissingData" },
  ],
  collaborators: ["roas-analyst", "growth-reporter", "conversion-tracker"],
  approval: null,
  dataSources: ["store", "analytics"],
});
