import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const hookGenerator = defineSkill({
  id: "hook-generator",
  version: "1.0.0",
  name: "Hook Generator",
  nameAr: "مولّد الخطافات",
  category: "creative",
  description: {
    ar: "يولد خطافات للثانيتين الأوليين من الفيديو أو السطر الأول من الإعلان، مصنفة حسب النوع.",
    en: "Generates first-two-second hooks for video and first lines for ads, grouped by type.",
  },
  input: businessContext.extend({ product: z.string(), persona: z.string().optional(), offer: z.string().optional(), platform: z.enum(["instagram", "tiktok", "snapchat", "meta", "google", "whatsapp"]), brandVoice: z.string().optional() }).extend({ count: z.number().int().min(5).max(20).default(10) }),
  steps: [
    "تحديد ألم/رغبة الشخصية",
    "توليد خطافات بأنواع مختلفة (سؤال، مفاجأة، قبل/بعد، اعتراض)",
    "استبعاد المبالغات والوعود الكاذبة",
    "ترتيبها حسب ملاءمتها للمنصة",
  ],
  instructions: `Generate {count} hooks for {platform} in {locale}. Mix types: question, pattern-interrupt, before/after, objection, POV, demonstration.
Each hook must be speakable in under 2 seconds (video) or fit one line (static). No false promises, no clickbait that the product cannot deliver.`,
  output: z.object({ hooks: z.array(z.object({ type: z.string(), text: z.string(), visualCue: z.string() })), ...meta }),
  outputFormat: "قائمة خطافات مع النوع والإشارة البصرية المقترحة.",
  quality: [
    "تنوع الأنواع",
    "قصيرة وقابلة للنطق",
    "لا وعود كاذبة",
  ],
  errors: [
    { when: "لا توجد شخصية", then: "يستخدم وصف الجمهور العام ويذكر ذلك" },
  ],
  collaborators: ["ad-copywriter", "ugc-creator", "product-video-director"],
  approval: "ad",
  dataSources: ["client_input"],
});
