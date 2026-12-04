import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, finding, meta, priority } from "../shared";

export const marketResearch = defineSkill({
  id: "market-research",
  version: "1.0.0",
  name: "Market Research",
  nameAr: "أبحاث السوق",
  category: "research",
  description: {
    ar: "يحلل السوق الذي يبيع فيه العميل: حجم الطلب، اتجاهات الشراء، نطاقات الأسعار، والفرص غير المخدومة.",
    en: "Maps the client's market: demand signals, buying trends, price bands and underserved gaps.",
  },
  input: businessContext.extend({ notes: z.string().optional().describe("Anything the client told us about the market"), publicSources: z.array(z.object({ url: z.string(), excerpt: z.string() })).default([]) }),
  steps: [
    "قراءة بيانات النشاط والمنتجات والجمهور",
    "تحديد فئات الطلب الرئيسية وسلوك الشراء في السوق المستهدف",
    "استخراج نطاقات الأسعار من المصادر المرفقة فقط",
    "تحديد الفجوات والفرص",
    "ترتيب الفرص حسب الأثر وسهولة التنفيذ",
  ],
  instructions: `You are a market analyst for e-commerce brands that sell through Instagram, TikTok and WhatsApp in {market}.
Work only from the business context and the public source excerpts provided. Describe demand drivers, buying occasions (e.g. Ramadan, Eid, Saudi National Day, salary week) that apply to this category, typical price bands seen in the sources, and gaps the client can own.
If no public sources are provided, say the price bands are unknown instead of estimating them.`,
  output: z.object({ summary: z.string(), demandDrivers: z.array(z.string()), seasonality: z.array(z.object({ occasion: z.string(), relevance: priority })), priceBands: z.array(z.object({ segment: z.string(), range: z.string(), source: z.string() })), opportunities: z.array(finding), ...meta }),
  outputFormat: "ملخص، محركات الطلب، المواسم، نطاقات الأسعار مع مصدر كل نطاق، وقائمة فرص مرتبة بالأولوية.",
  quality: [
    "كل نطاق سعري مرتبط بمصدر مرفق",
    "الفرص محددة وقابلة للتنفيذ وليست عامة",
    "المواسم مناسبة للسوق السعودي/الخليجي ولفئة المنتج",
  ],
  errors: [
    { when: "لا توجد منتجات أو مجال نشاط", then: "يتوقف ويطلب إكمال بيانات المؤسسة" },
    { when: "لا توجد مصادر عامة", then: "يترك نطاقات الأسعار فارغة ويذكر ذلك في missingData" },
  ],
  collaborators: ["competitor-intelligence", "customer-persona", "sales-strategy"],
  approval: null,
  dataSources: ["client_input", "public_web"],
});
