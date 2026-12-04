import { z } from "zod";
import { defineSkill } from "../types";
import { meta } from "../shared";

export const conversionTracker = defineSkill({
  id: "conversion-tracker",
  version: "1.0.0",
  name: "Conversion Tracker",
  nameAr: "متتبع التحويلات",
  category: "analytics",
  description: {
    ar: "يخطط أحداث التتبع (GA4، Meta Pixel/CAPI، TikTok Pixel) ويتحقق من أنها تعمل قبل الاعتماد على أرقامها.",
    en: "Plans tracking events (GA4, Meta Pixel/CAPI, TikTok Pixel) and verifies they fire before their numbers are trusted.",
  },
  input: z.object({ locale: z.enum(["ar", "en"]).default("ar"), platform: z.string().describe("Store platform, e.g. Salla, Zid, Shopify"), observedEvents: z.array(z.object({ tool: z.string(), event: z.string(), firing: z.boolean(), evidence: z.string() })).default([]) }),
  steps: [
    "تحديد الأحداث المطلوبة للقمع",
    "مقارنتها بالأحداث المرصودة فعلياً",
    "تحديد الناقص أو المكرر",
    "خطة إصلاح",
    "تحديد ما يمكن الوثوق به من الأرقام",
  ],
  instructions: `List the events the funnel needs (page_view, view_item, add_to_cart, begin_checkout, purchase, lead) per tool. Compare with observedEvents: an event counts as working only if firing is true with evidence.
Output which metrics are trustworthy now and a fix plan for the rest. Do not claim any integration works unless observedEvents shows it.`,
  output: z.object({ required: z.array(z.object({ tool: z.string(), event: z.string(), status: z.enum(["working", "missing", "broken", "unverified"]) })), trustworthyMetrics: z.array(z.string()), fixPlan: z.array(z.string()), ...meta }),
  outputFormat: "جدول الأحداث بحالتها، المقاييس الموثوقة، وخطة الإصلاح.",
  quality: [
    "لا حالة working بدون دليل",
    "خطة إصلاح محددة للمنصة",
  ],
  errors: [
    { when: "لا أحداث مرصودة", then: "كل الأحداث unverified" },
  ],
  collaborators: ["cro-analyst", "retargeting-automation", "sales-analytics"],
  approval: null,
  dataSources: ["analytics", "store", "ad_platform"],
});
