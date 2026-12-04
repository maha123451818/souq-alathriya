import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const offerBuilder = defineSkill({
  id: "offer-builder",
  version: "1.0.0",
  name: "Offer Builder",
  nameAr: "بناء العروض",
  category: "strategy",
  description: {
    ar: "يصمم عروضاً وباقات ترفع قيمة السلة وتسرّع قرار الشراء، مع حساب الهامش من الأسعار المدخلة.",
    en: "Designs offers and bundles that raise basket value, with margin math from the prices given.",
  },
  input: businessContext.extend({ unitCosts: z.array(z.object({ product: z.string(), cost: z.number().nonnegative() })).default([]), minMarginPercent: z.number().min(0).max(100).default(30) }),
  steps: [
    "قراءة الأسعار والتكاليف",
    "اقتراح 3 عروض (باقة، حافز كمية، هدية/شحن)",
    "حساب الهامش لكل عرض إذا توفرت التكلفة",
    "استبعاد ما يقل عن الحد الأدنى للهامش",
    "كتابة نص العرض كما يراه العميل",
  ],
  instructions: `You design offers for an online store. Propose exactly 3 offers using the client's real products and prices.
If unit costs are given, compute the margin of each offer and drop any below minMarginPercent. If costs are missing, set margin to null and say so.
Write the customer-facing offer line in {locale}, short and clear, no fake urgency (no fake countdowns or fake stock counts).`,
  output: z.object({ offers: z.array(z.object({ name: z.string(), type: z.enum(["bundle", "quantity", "gift", "shipping", "other"]), products: z.array(z.string()), price: z.number(), marginPercent: z.number().nullable(), customerLine: z.string(), whyItWorks: z.string() })), ...meta }),
  outputFormat: "3 عروض مع المنتجات والسعر والهامش (أو null) والنص الموجه للعميل.",
  quality: [
    "الأسعار من منتجات حقيقية",
    "الهامش محسوب بشكل صحيح أو null",
    "لا استعجال زائف",
  ],
  errors: [
    { when: "لا توجد منتجات", then: "يتوقف ويطلب إضافة المنتجات" },
  ],
  collaborators: ["sales-strategy", "competitor-intelligence", "ad-copywriter"],
  approval: "content",
  dataSources: ["client_input", "store"],
});
