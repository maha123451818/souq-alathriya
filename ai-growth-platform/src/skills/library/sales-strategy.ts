import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const salesStrategy = defineSkill({
  id: "sales-strategy",
  version: "1.0.0",
  name: "Sales Strategy",
  nameAr: "استراتيجية المبيعات",
  category: "strategy",
  description: {
    ar: "يجمع نتائج البحث في استراتيجية 30 يوماً: الشرائح، الرسائل، العروض، القنوات، وتوزيع الميزانية.",
    en: "Turns research into a 30-day sales strategy: segments, messages, offers, channels and budget split.",
  },
  input: businessContext.extend({ monthlyBudget: z.number().nonnegative(), research: z.string().describe("Summaries from market, competitor and persona runs"), constraints: z.string().optional() }),
  steps: [
    "قراءة مخرجات البحث",
    "اختيار الشرائح ذات الأولوية",
    "صياغة الرسائل الأساسية لكل شريحة",
    "اختيار القنوات وتوزيع الميزانية كنسب",
    "تحديد مؤشرات النجاح وطريقة قياسها",
  ],
  instructions: `You are a growth strategist. Build a 30-day sales strategy from the research summaries.
Pick priority segments, a core message per segment, the offers to lead with, the channels and a budget split in percentages that sums to 100.
KPIs must be things we can measure from connected data (visits, leads, orders, conversion rate, ROAS); do not promise target numbers, give the measurement method instead.`,
  output: z.object({ segments: z.array(z.object({ name: z.string(), why: z.string(), message: z.string() })), offers: z.array(z.string()), channels: z.array(z.object({ channel: z.string(), role: z.string(), budgetSharePercent: z.number() })), kpis: z.array(z.object({ name: z.string(), howMeasured: z.string() })), risks: z.array(z.string()), ...meta }),
  outputFormat: "شرائح ورسائل، عروض، قنوات مع نسبة الميزانية (مجموعها 100)، مؤشرات قياس، ومخاطر.",
  quality: [
    "مجموع نسب الميزانية = 100",
    "كل مؤشر له طريقة قياس من بيانات فعلية",
    "لا وعود برقم مبيعات",
  ],
  errors: [
    { when: "الميزانية صفر", then: "يقترح قنوات عضوية وواتساب فقط ويذكر ذلك" },
    { when: "نسب لا تساوي 100", then: "يرفضها المحرك ويعيد المحاولة مرة" },
  ],
  collaborators: ["market-research", "competitor-intelligence", "customer-persona", "offer-builder", "campaign-planner"],
  approval: "content",
  dataSources: ["client_input"],
});
