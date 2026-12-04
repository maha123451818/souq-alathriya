import { z } from "zod";
import { defineSkill } from "../types";
import { meta } from "../shared";

export const leadManager = defineSkill({
  id: "lead-manager",
  version: "1.0.0",
  name: "Lead Manager",
  nameAr: "إدارة العملاء المحتملين",
  category: "crm",
  description: {
    ar: "يصنف العملاء المحتملين حسب الجاهزية للشراء ويقترح الخطوة التالية لكل واحد.",
    en: "Scores leads by purchase readiness and proposes the next step for each.",
  },
  input: z.object({ locale: z.enum(["ar", "en"]).default("ar"), leads: z.array(z.object({ id: z.string(), source: z.string(), lastMessage: z.string().optional(), interactions: z.number().int().nonnegative(), productInterest: z.string().optional(), consentWhatsapp: z.boolean() })).min(1) }),
  steps: [
    "قراءة تفاعلات كل عميل محتمل",
    "تصنيفه (ساخن/دافئ/بارد) مع السبب",
    "اقتراح الخطوة التالية",
    "منع أي رسالة واتساب لمن لم يوافق",
  ],
  instructions: `Classify each lead as hot, warm or cold with a one-line reason from its data. Propose the next step.
A WhatsApp follow-up may be suggested ONLY when consentWhatsapp is true; otherwise suggest a channel the lead used to contact us. Suggestions are drafts; nothing is sent automatically.`,
  output: z.object({ leads: z.array(z.object({ id: z.string(), stage: z.enum(["hot", "warm", "cold"]), reason: z.string(), nextStep: z.string(), channel: z.string() })), ...meta }),
  outputFormat: "لكل عميل: المرحلة، السبب، الخطوة التالية، والقناة.",
  quality: [
    "لا واتساب بدون موافقة",
    "السبب من البيانات",
    "خطوة واحدة واضحة لكل عميل",
  ],
  errors: [
    { when: "قائمة فارغة", then: "يرفض الإدخال" },
  ],
  collaborators: ["crm-builder", "whatsapp-followup"],
  approval: null,
  dataSources: ["crm"],
});
