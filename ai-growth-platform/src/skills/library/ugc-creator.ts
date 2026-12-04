import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const ugcCreator = defineSkill({
  id: "ugc-creator",
  version: "1.0.0",
  name: "UGC Creator",
  nameAr: "سيناريوهات UGC",
  category: "creative",
  description: {
    ar: "يكتب سيناريوهات محتوى بأسلوب تجربة المستخدم ليصورها مبدعون حقيقيون، مع موجز للمبدع.",
    en: "Writes UGC-style scripts and a creator brief for real creators to film.",
  },
  input: businessContext.extend({ product: z.string(), persona: z.string().optional(), offer: z.string().optional(), platform: z.enum(["instagram", "tiktok", "snapchat", "meta", "google", "whatsapp"]), brandVoice: z.string().optional() }).extend({ durationSeconds: z.number().int().min(10).max(90).default(30) }),
  steps: [
    "اختيار زاوية التجربة",
    "كتابة السيناريو مشهداً بمشهد بتوقيت",
    "كتابة موجز المبدع (ما يقول/لا يقول)",
    "إضافة متطلبات الإفصاح عن الإعلان",
  ],
  instructions: `Write 2 UGC scripts of about {durationSeconds}s for {platform} in {locale}. Each scene has time range, shot, spoken line and on-screen text.
Scripts are for real creators describing their real experience: do not script fake testimonials or results; include an ad-disclosure note (e.g. "إعلان") as required by Saudi advertising rules.`,
  output: z.object({ scripts: z.array(z.object({ title: z.string(), scenes: z.array(z.object({ time: z.string(), shot: z.string(), line: z.string(), onScreenText: z.string() })) })), creatorBrief: z.object({ do: z.array(z.string()), dont: z.array(z.string()) }), disclosure: z.string(), ...meta }),
  outputFormat: "سيناريوهان بمشاهد موقوتة، موجز للمبدع، ونص الإفصاح.",
  quality: [
    "مدة المشاهد تساوي المدة المطلوبة تقريباً",
    "لا شهادات مختلقة",
    "يتضمن الإفصاح",
  ],
  errors: [
    { when: "مدة أقل من 10 ثوانٍ", then: "يرفض الإدخال" },
  ],
  collaborators: ["hook-generator", "product-video-director", "customer-persona"],
  approval: "content",
  dataSources: ["client_input"],
});
