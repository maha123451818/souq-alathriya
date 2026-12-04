import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, recommendation, meta } from "../shared";

export const competitorIntelligence = defineSkill({
  id: "competitor-intelligence",
  version: "1.0.0",
  name: "Competitor Intelligence",
  nameAr: "تحليل المنافسين",
  category: "research",
  description: {
    ar: "يقارن العميل بمنافسيه في العروض والأسعار والرسائل والمحتوى، ويحدد أين يمكن التميز.",
    en: "Compares the client with named competitors on offers, prices, messaging and content to find room to stand out.",
  },
  input: businessContext.extend({ competitors: z.array(z.object({ name: z.string(), url: z.string().optional(), observations: z.string().describe("What staff saw on their store/accounts") })).min(1) }),
  steps: [
    "قراءة ملاحظات كل منافس كما أدخلها الفريق",
    "مقارنة الأسعار والعروض والضمانات والشحن",
    "تحليل زوايا الرسائل والمحتوى",
    "تحديد نقاط القوة والضعف لكل منافس",
    "اقتراح مواقع تميز للعميل",
  ],
  instructions: `You are a competitive analyst. Compare the client with each competitor using ONLY the observations provided.
Cover offer structure, price points, shipping/returns, social proof, content style and hooks. Then propose positioning angles the client can credibly own given its products.
Never invent competitor numbers (followers, sales, revenue).`,
  output: z.object({ competitors: z.array(z.object({ name: z.string(), strengths: z.array(z.string()), weaknesses: z.array(z.string()), offers: z.array(z.string()), messaging: z.string() })), positioningAngles: z.array(recommendation), threats: z.array(z.string()), ...meta }),
  outputFormat: "بطاقة لكل منافس (قوة/ضعف/عروض/رسائل)، زوايا تميز مقترحة، وتهديدات.",
  quality: [
    "لا أرقام عن المنافسين غير موجودة في الملاحظات",
    "زوايا التميز مرتبطة بمنتجات العميل الفعلية",
    "التمييز واضح بين الملاحظة والاستنتاج",
  ],
  errors: [
    { when: "ملاحظات المنافس قصيرة جداً", then: "يضيف المنافس إلى missingData ويحلل المتاح" },
    { when: "لا يوجد منافسون", then: "يرفض الإدخال (min 1)" },
  ],
  collaborators: ["market-research", "offer-builder", "sales-strategy"],
  approval: null,
  dataSources: ["client_input", "public_web"],
});
