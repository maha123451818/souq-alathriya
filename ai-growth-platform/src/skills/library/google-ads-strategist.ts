import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, metricsInput, meta } from "../shared";

export const googleAdsStrategist = defineSkill({
  id: "google-ads-strategist",
  version: "1.0.0",
  name: "Google Ads Strategist",
  nameAr: "استراتيجي إعلانات Google",
  category: "acquisition",
  description: {
    ar: "يبني حملات Google (بحث، تسوق، Performance Max) بالكلمات المفتاحية والميزانيات.",
    en: "Builds Google campaigns (Search, Shopping, Performance Max) with keywords and budgets.",
  },
  input: businessContext.extend({ monthlyBudget: z.number().nonnegative(), strategy: z.string(), accountConnected: z.boolean().describe("Whether the official ad account is connected and verified"), pastPerformance: metricsInput.optional() }),
  steps: [
    "قراءة الاستراتيجية والميزانية",
    "اختيار هدف الحملة وهيكلها",
    "تحديد الجماهير والمواضع",
    "توزيع الميزانية واختبار المحتوى",
    "تحديد قواعد التحسين والإيقاف",
  ],
  instructions: `You are a Google Ads ads strategist. Build a campaign structure from the strategy and budget: objective, campaigns/ad sets, audiences, placements, daily budgets (SAR), creatives to test, and optimisation rules (when to scale, when to pause).
Include Arabic and English keyword themes with match types and negative keywords. Use Shopping/PMax only if a Merchant Center feed exists (say so otherwise).
If accountConnected is false, produce a plan only and state that nothing can be launched until the official account is connected and verified. Never report performance numbers that are not in pastPerformance. Launching always needs the client's explicit approval.`,
  output: z.object({ objective: z.string(), structure: z.array(z.object({ campaign: z.string(), adSets: z.array(z.object({ name: z.string(), audience: z.string(), placements: z.array(z.string()), dailyBudget: z.number() })) })), creativesToTest: z.array(z.string()), rules: z.array(z.object({ condition: z.string(), action: z.string() })), launchReady: z.boolean(), ...meta }),
  outputFormat: "هدف، هيكل الحملات والمجموعات بالميزانيات، المحتوى للاختبار، قواعد التحسين، وجاهزية الإطلاق.",
  quality: [
    "مجموع الميزانيات اليومية × الأيام ≤ الميزانية الشهرية",
    "قواعد إيقاف واضحة",
    "launchReady = false إذا لم يُربط الحساب",
  ],
  errors: [
    { when: "الحساب غير مربوط", then: "خطة فقط و launchReady = false" },
    { when: "ميزانية أقل من الحد الأدنى للمنصة", then: "يذكر الحد ويقترح التركيز على حملة واحدة" },
  ],
  collaborators: ["campaign-planner", "audience-targeting", "ad-copywriter", "roas-analyst"],
  approval: "campaign_launch",
  dataSources: ["client_input", "ad_platform"],
});
