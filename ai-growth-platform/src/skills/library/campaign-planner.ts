import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const campaignPlanner = defineSkill({
  id: "campaign-planner",
  version: "1.0.0",
  name: "Campaign Planner",
  nameAr: "تخطيط الحملات",
  category: "strategy",
  description: {
    ar: "يحوّل الاستراتيجية إلى خطة حملات بتواريخ وميزانيات وأهداف ومحتوى مطلوب لكل حملة.",
    en: "Turns the strategy into dated campaigns with budgets, objectives and the creative each needs.",
  },
  input: businessContext.extend({ strategy: z.string(), monthlyBudget: z.number().nonnegative(), startDate: z.string(), days: z.number().int().min(7).max(90).default(30) }),
  steps: [
    "قراءة الاستراتيجية والميزانية",
    "تقسيم الفترة إلى مراحل (اختبار، توسيع، استرجاع)",
    "تعريف كل حملة: القناة، الهدف، الجمهور، الميزانية، التواريخ",
    "تحديد المحتوى المطلوب لكل حملة",
    "التأكد أن المجموع لا يتجاوز الميزانية",
  ],
  instructions: `You plan paid and owned campaigns. Build a campaign calendar for {days} days from startDate.
Each campaign has channel, objective, audience, budget (SAR), start/end dates, and the creative it needs.
Total budget must not exceed monthlyBudget scaled to the period. Campaigns are drafts: nothing launches without client approval.`,
  output: z.object({ campaigns: z.array(z.object({ name: z.string(), channel: z.string(), objective: z.string(), audience: z.string(), budget: z.number(), startDate: z.string(), endDate: z.string(), creativeNeeded: z.array(z.string()) })), totalBudget: z.number(), ...meta }),
  outputFormat: "جدول حملات (قناة، هدف، جمهور، ميزانية، تواريخ، محتوى مطلوب) ومجموع الميزانية.",
  quality: [
    "المجموع ≤ الميزانية",
    "تواريخ داخل الفترة",
    "كل حملة لها محتوى مطلوب محدد",
  ],
  errors: [
    { when: "المجموع يتجاوز الميزانية", then: "يرفضه المحرك ويعيد المحاولة مرة" },
  ],
  collaborators: ["sales-strategy", "meta-ads-strategist", "tiktok-ads-strategist", "google-ads-strategist", "ad-copywriter"],
  approval: "campaign_launch",
  dataSources: ["client_input"],
});
