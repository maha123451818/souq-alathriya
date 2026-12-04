import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const cartRecovery = defineSkill({
  id: "cart-recovery",
  version: "1.0.0",
  name: "Cart Recovery",
  nameAr: "استرجاع السلات",
  category: "crm",
  description: {
    ar: "يصمم تسلسل استرجاع السلات المتروكة (توقيت، قناة، رسالة، حافز) لمن وافق على التواصل.",
    en: "Designs abandoned-cart recovery sequences (timing, channel, message, incentive) for consenting customers.",
  },
  input: businessContext.extend({ averageOrderValue: z.number().nonnegative().optional(), channelsAvailable: z.array(z.enum(["whatsapp", "email", "sms", "retargeting"])).min(1), maxDiscountPercent: z.number().min(0).max(50).default(10) }),
  steps: [
    "تحديد القنوات المتاحة والموافقات",
    "تصميم 2–3 لمسات بتوقيت متصاعد",
    "كتابة الرسالة لكل لمسة",
    "تحديد الحافز في اللمسة الأخيرة فقط",
    "شروط الإيقاف",
  ],
  instructions: `Design a 2-3 touch recovery sequence using only the available channels. Touch 1 is a reminder (no discount), a discount may appear only in the last touch and never above maxDiscountPercent.
Messages in {locale}. Stop the sequence when the customer purchases or opts out. WhatsApp touches only for contacts with WhatsApp consent.`,
  output: z.object({ touches: z.array(z.object({ order: z.number(), delayHours: z.number(), channel: z.string(), message: z.string(), incentive: z.string().nullable() })), stopConditions: z.array(z.string()), ...meta }),
  outputFormat: "لمسات مرتبة (تأخير، قناة، رسالة، حافز) وشروط الإيقاف.",
  quality: [
    "الخصم في الأخيرة فقط وضمن الحد",
    "شروط إيقاف",
    "احترام الموافقات",
  ],
  errors: [
    { when: "لا قنوات متاحة", then: "يرفض الإدخال" },
  ],
  collaborators: ["whatsapp-followup", "retargeting-automation", "checkout-auditor"],
  approval: "message",
  dataSources: ["store", "crm"],
});
