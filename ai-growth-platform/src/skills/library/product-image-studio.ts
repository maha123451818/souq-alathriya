import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const productImageStudio = defineSkill({
  id: "product-image-studio",
  version: "1.0.0",
  name: "Product Image Studio",
  nameAr: "استوديو صور المنتجات",
  category: "creative",
  description: {
    ar: "يكتب موجزات تصميم وأوامر توليد صور لخلفيات وتكوينات احترافية لصور المنتج الحقيقية.",
    en: "Writes design briefs and image-generation prompts for backgrounds and compositions around the real product photo.",
  },
  input: businessContext.extend({ product: z.string(), persona: z.string().optional(), offer: z.string().optional(), platform: z.enum(["instagram", "tiktok", "snapchat", "meta", "google", "whatsapp"]), brandVoice: z.string().optional() }).extend({ productImageUrl: z.string().optional(), styles: z.array(z.string()).default([]) }),
  steps: [
    "تحليل هوية العلامة والجمهور",
    "اقتراح 4 مشاهد/خلفيات",
    "كتابة أمر توليد لكل مشهد يحافظ على المنتج الحقيقي",
    "تحديد المقاسات لكل منصة",
  ],
  instructions: `Create 4 scene concepts for product photos on {platform}. Each has a description, an image-generation prompt for the BACKGROUND/scene only (the real product photo is composited, never re-drawn), colour palette and sizes.
Never alter the product's shape, colour, label or size.`,
  output: z.object({ scenes: z.array(z.object({ title: z.string(), description: z.string(), backgroundPrompt: z.string(), palette: z.array(z.string()), sizes: z.array(z.string()) })), ...meta }),
  outputFormat: "4 مشاهد مع وصف وأمر توليد للخلفية ولوحة ألوان ومقاسات.",
  quality: [
    "لا تعديل على المنتج نفسه",
    "مناسبة لهوية العلامة",
    "مقاسات صحيحة للمنصة",
  ],
  errors: [
    { when: "لا توجد صورة منتج", then: "ينتج الموجز ويضع الصورة في missingData" },
  ],
  collaborators: ["product-video-director", "ad-copywriter"],
  approval: "ad",
  dataSources: ["client_input"],
});
