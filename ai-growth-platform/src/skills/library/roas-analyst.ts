import { z } from "zod";
import { defineSkill } from "../types";
import { metricsInput, meta } from "../shared";

export const roasAnalyst = defineSkill({
  id: "roas-analyst",
  version: "1.0.0",
  name: "ROAS Analyst",
  nameAr: "محلل العائد على الإعلان",
  category: "analytics",
  description: {
    ar: "يحسب العائد على الإنفاق الإعلاني لكل حملة من بيانات المنصات والمتجر، ويقترح إعادة توزيع الميزانية.",
    en: "Computes ROAS per campaign from platform and store data and suggests budget reallocation.",
  },
  input: metricsInput.extend({ campaigns: z.array(z.object({ name: z.string(), spend: z.number().nonnegative(), attributedRevenue: z.number().nonnegative().nullable(), source: z.enum(["ad_platform", "store", "analytics"]) })).min(1), targetRoas: z.number().positive().optional() }),
  steps: [
    "التحقق من الإنفاق والإيراد ومصدرهما",
    "حساب ROAS لكل حملة",
    "مقارنة بالهدف",
    "اقتراح نقل الميزانية مع التحفظات",
  ],
  instructions: `Compute ROAS = attributedRevenue / spend for each campaign (null if revenue is null or spend is 0). Note attribution differences between platform-reported and store revenue. Suggest reallocations as proposals requiring approval (approval kind: budget_change). Use ONLY the metrics provided; every number you output must be computed from them and keep its source. If a needed metric is missing, return null and list it in missingData. Never estimate or fill gaps.`,
  output: z.object({ campaigns: z.array(z.object({ name: z.string(), spend: z.number(), revenue: z.number().nullable(), roas: z.number().nullable(), source: z.string(), verdict: z.enum(["scale", "keep", "fix", "pause", "insufficient_data"]) })), reallocation: z.array(z.object({ from: z.string(), to: z.string(), amount: z.number(), reason: z.string() })), attributionNotes: z.array(z.string()), ...meta }),
  outputFormat: "ROAS لكل حملة مع المصدر والحكم، مقترحات نقل الميزانية، وملاحظات الإسناد.",
  quality: [
    "الحساب صحيح",
    "يميز بين إسناد المنصة والمتجر",
    "مقترحات الميزانية تحتاج موافقة",
  ],
  errors: [
    { when: "إنفاق صفر", then: "roas = null و insufficient_data" },
  ],
  collaborators: ["sales-analytics", "meta-ads-strategist", "growth-reporter"],
  approval: "budget_change",
  dataSources: ["ad_platform", "store"],
});
