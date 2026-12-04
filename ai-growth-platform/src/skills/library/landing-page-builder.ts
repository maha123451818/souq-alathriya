import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const landingPageBuilder = defineSkill({
  id: "landing-page-builder",
  version: "1.0.0",
  name: "Landing Page Builder",
  nameAr: "بناء صفحات الهبوط",
  category: "conversion",
  description: {
    ar: "يكتب هيكل ومحتوى صفحة هبوط لحملة محددة، أقساماً جاهزة للتنفيذ.",
    en: "Writes the structure and copy of a campaign landing page, section by section.",
  },
  input: businessContext.extend({ product: z.string(), persona: z.string().optional(), offer: z.string().optional(), platform: z.enum(["instagram", "tiktok", "snapchat", "meta", "google", "whatsapp"]), brandVoice: z.string().optional() }).extend({ campaignGoal: z.string() }),
  steps: [
    "تحديد هدف الصفحة وجمهورها",
    "ترتيب الأقسام (بطل، فوائد، دليل، عرض، أسئلة، دعوة)",
    "كتابة محتوى كل قسم",
    "تحديد عنصر التتبع لكل دعوة",
  ],
  instructions: `Write a landing page for the campaign goal in {locale}. Output ordered sections, each with heading, body and CTA where relevant.
Social proof sections must use real reviews only: if none are provided, output a placeholder marked "[real review needed]". Include the tracking event name for each CTA.`,
  output: z.object({ sections: z.array(z.object({ kind: z.string(), heading: z.string(), body: z.string(), cta: z.string().nullable(), trackingEvent: z.string().nullable() })), seo: z.object({ title: z.string(), description: z.string() }), ...meta }),
  outputFormat: "أقسام مرتبة (نوع، عنوان، نص، دعوة، حدث تتبع) وبيانات SEO.",
  quality: [
    "لا تقييمات مختلقة",
    "كل دعوة لها حدث تتبع",
    "رسالة واحدة واضحة",
  ],
  errors: [
    { when: "لا يوجد هدف حملة", then: "يرفض الإدخال" },
  ],
  collaborators: ["ad-copywriter", "conversion-tracker", "ab-testing"],
  approval: "content",
  dataSources: ["client_input"],
});
