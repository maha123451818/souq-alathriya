import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const whatsappFollowup = defineSkill({
  id: "whatsapp-followup",
  version: "1.0.0",
  name: "WhatsApp Follow-up",
  nameAr: "متابعة واتساب",
  category: "crm",
  description: {
    ar: "يكتب قوالب رسائل متابعة واتساب متوافقة مع سياسات واتساب للأعمال، لا تُرسل إلا بعد الموافقة ولمن وافق فقط.",
    en: "Writes WhatsApp Business-compliant follow-up templates; sent only after approval and only to opted-in contacts.",
  },
  input: businessContext.extend({ scenario: z.enum(["new_lead", "post_purchase", "back_in_stock", "reorder", "question_answered"]), offer: z.string().optional() }),
  steps: [
    "تحديد السيناريو والهدف",
    "كتابة قالب قصير بمتغيرات",
    "اختيار تصنيف القالب (Marketing/Utility)",
    "إضافة خيار إيقاف الرسائل",
    "تحديد التوقيت",
  ],
  instructions: `Write 2 WhatsApp Business message templates for the scenario in {locale}. Use variables like {{1}} for name. Keep under 550 characters, friendly, no ALL CAPS, no fake urgency.
Set the template category (MARKETING or UTILITY) correctly, include an opt-out line for marketing, and a send-time suggestion. These go to approval; sending requires a connected official WhatsApp Business account and recipient opt-in.`,
  output: z.object({ templates: z.array(z.object({ name: z.string(), category: z.enum(["MARKETING", "UTILITY"]), body: z.string(), variables: z.array(z.string()), buttons: z.array(z.string()), optOut: z.string().nullable(), sendTime: z.string() })), ...meta }),
  outputFormat: "قالبان (اسم، تصنيف، نص بمتغيرات، أزرار، سطر الإيقاف، توقيت).",
  quality: [
    "تصنيف صحيح",
    "سطر إيقاف للتسويق",
    "لا استعجال زائف",
    "ضمن حد الطول",
  ],
  errors: [
    { when: "واتساب الأعمال غير مربوط", then: "ينتج القوالب ويذكر أنها لن تُرسل قبل الربط" },
  ],
  collaborators: ["lead-manager", "cart-recovery", "crm-builder"],
  approval: "message",
  dataSources: ["client_input", "crm"],
});
