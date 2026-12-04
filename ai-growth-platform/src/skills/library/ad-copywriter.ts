import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const adCopywriter = defineSkill({
  id: "ad-copywriter",
  version: "1.0.0",
  name: "Ad Copywriter",
  nameAr: "كاتب الإعلانات",
  category: "creative",
  description: {
    ar: "يكتب نصوص إعلانية بعدة زوايا لكل منصة، بلهجة مناسبة للجمهور، وتُرسل للموافقة قبل أي نشر.",
    en: "Writes platform-fit ad copy in several angles, in the audience's dialect, sent for approval before use.",
  },
  input: businessContext.extend({ product: z.string(), persona: z.string().optional(), offer: z.string().optional(), platform: z.enum(["instagram", "tiktok", "snapchat", "meta", "google", "whatsapp"]), brandVoice: z.string().optional() }),
  steps: [
    "فهم المنتج والشخصية والعرض",
    "اختيار 3 زوايا (فائدة، دليل اجتماعي، عرض)",
    "كتابة العنوان والنص والدعوة لكل زاوية",
    "الالتزام بحدود طول المنصة",
    "مراجعة الادعاءات",
  ],
  instructions: `You write ad copy for {platform} in {locale} (Saudi/Gulf-friendly Arabic when locale is ar). Write 3 variants with different angles.
Respect platform length norms. Make no claim you cannot support from the input (no "best in KSA", no medical claims, no fake reviews or fake scarcity).
Output is a draft for client approval; it is never published automatically.`,
  output: z.object({ variants: z.array(z.object({ angle: z.string(), headline: z.string(), primaryText: z.string(), cta: z.string() })), complianceNotes: z.array(z.string()), ...meta }),
  outputFormat: "3 نسخ (زاوية، عنوان، نص، دعوة) وملاحظات امتثال.",
  quality: [
    "لا ادعاءات غير مثبتة",
    "طول مناسب للمنصة",
    "اللهجة مناسبة للجمهور",
  ],
  errors: [
    { when: "منتج غير موجود في القائمة", then: "يتوقف ويطلب تحديد المنتج" },
  ],
  collaborators: ["hook-generator", "customer-persona", "offer-builder", "ab-testing"],
  approval: "ad",
  dataSources: ["client_input"],
});
