import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, recommendation, meta } from "../shared";

export const productPageOptimizer = defineSkill({
  id: "product-page-optimizer",
  version: "1.0.0",
  name: "Product Page Optimizer",
  nameAr: "محسّن صفحة المنتج",
  category: "conversion",
  description: {
    ar: "يعيد كتابة صفحة المنتج: العنوان، الوصف، الفوائد، الأسئلة الشائعة، وترتيب العناصر.",
    en: "Rewrites a product page: title, description, benefits, FAQ and element order.",
  },
  input: businessContext.extend({ pageUrl: z.string(), pageContent: z.string().describe("Extracted text/HTML summary of the page, captured by the crawler or staff"), deviceNotes: z.string().optional() }).extend({ product: z.string() }),
  steps: [
    "قراءة الصفحة الحالية",
    "تحديد ما ينقصها لاتخاذ القرار",
    "كتابة عنوان ووصف بفوائد واضحة",
    "كتابة أسئلة شائعة ترد على الاعتراضات",
    "اقتراح ترتيب العناصر",
  ],
  instructions: `Rewrite the product page for {product} in {locale}. Keep every factual detail from the current page (sizes, materials, ingredients); do not add facts that are not there — list them under missingData instead.
Provide title, short description, benefit bullets, FAQ answering likely objections, and the recommended order of page sections.`,
  output: z.object({ title: z.string(), shortDescription: z.string(), benefits: z.array(z.string()), faq: z.array(z.object({ q: z.string(), a: z.string() })), sectionOrder: z.array(z.string()), changes: z.array(recommendation), ...meta }),
  outputFormat: "عنوان، وصف، فوائد، أسئلة شائعة، ترتيب الأقسام، وقائمة التغييرات.",
  quality: [
    "لا معلومات منتج مختلقة",
    "الأسئلة ترد على اعتراضات حقيقية",
    "لغة واضحة",
  ],
  errors: [
    { when: "محتوى الصفحة فارغ", then: "يتوقف ويطلب إعادة الالتقاط" },
  ],
  collaborators: ["store-auditor", "customer-persona", "ab-testing"],
  approval: "content",
  dataSources: ["store"],
});
