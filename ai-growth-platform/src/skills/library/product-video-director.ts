import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const productVideoDirector = defineSkill({
  id: "product-video-director",
  version: "1.0.0",
  name: "Product Video Director",
  nameAr: "مخرج فيديو المنتج",
  category: "creative",
  description: {
    ar: "يكتب قائمة لقطات وإرشادات تصوير وإضاءة لفيديو منتج قصير، قابلة للتنفيذ بالجوال.",
    en: "Produces a shot list with framing, lighting and edit notes for a short product video shootable on a phone.",
  },
  input: businessContext.extend({ product: z.string(), persona: z.string().optional(), offer: z.string().optional(), platform: z.enum(["instagram", "tiktok", "snapchat", "meta", "google", "whatsapp"]), brandVoice: z.string().optional() }).extend({ durationSeconds: z.number().int().min(6).max(60).default(15), aspect: z.enum(["9:16", "1:1", "4:5", "16:9"]).default("9:16") }),
  steps: [
    "تحديد الرسالة الواحدة للفيديو",
    "كتابة قائمة اللقطات بالترتيب والتوقيت",
    "تحديد الإضاءة والخلفية والحركة",
    "ملاحظات المونتاج والصوت والنص على الشاشة",
  ],
  instructions: `You direct a {durationSeconds}s {aspect} product video for {platform}. Output a shot list a small team can film on a phone.
For each shot give duration, framing, movement, lighting, props, and on-screen text in {locale}. Show the product truthfully (no misleading size/colour edits).`,
  output: z.object({ concept: z.string(), shots: z.array(z.object({ order: z.number(), seconds: z.number(), framing: z.string(), movement: z.string(), lighting: z.string(), props: z.array(z.string()), onScreenText: z.string() })), editNotes: z.array(z.string()), music: z.string(), ...meta }),
  outputFormat: "فكرة، قائمة لقطات موقوتة، ملاحظات مونتاج، واقتراح موسيقى.",
  quality: [
    "مجموع التوقيتات ≈ المدة",
    "قابلة للتصوير بالجوال",
    "لا تضليل في عرض المنتج",
  ],
  errors: [
    { when: "نسبة عرض غير مناسبة للمنصة", then: "يقترح النسبة الصحيحة في assumptions" },
  ],
  collaborators: ["hook-generator", "ugc-creator", "product-image-studio"],
  approval: "content",
  dataSources: ["client_input"],
});
