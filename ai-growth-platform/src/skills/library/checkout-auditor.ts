import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, finding, meta } from "../shared";

export const checkoutAuditor = defineSkill({
  id: "checkout-auditor",
  version: "1.0.0",
  name: "Checkout Auditor",
  nameAr: "مدقق الدفع",
  category: "conversion",
  description: {
    ar: "يراجع خطوات السلة والدفع: عدد الخطوات، الحقول، طرق الدفع، الرسوم المفاجئة، والثقة.",
    en: "Reviews cart and checkout: steps, fields, payment methods, surprise fees and trust.",
  },
  input: businessContext.extend({ steps: z.array(z.object({ name: z.string(), fields: z.array(z.string()), notes: z.string().optional() })).min(1), paymentMethods: z.array(z.string()), shippingFees: z.string().optional() }),
  steps: [
    "سرد خطوات الدفع والحقول",
    "تحديد الحقول غير الضرورية",
    "فحص طرق الدفع المحلية وظهور الرسوم",
    "اقتراح التبسيط",
  ],
  instructions: `Audit the checkout described. Flag unnecessary fields, late-revealed fees, missing local payment methods (Mada, Apple Pay, STC Pay, Tabby/Tamara where relevant) and trust gaps.
Every issue references the step it was found in.`,
  output: z.object({ issues: z.array(finding.extend({ step: z.string(), fix: z.string() })), recommendedFlow: z.array(z.string()), ...meta }),
  outputFormat: "مشاكل لكل خطوة مع الإصلاح، وتسلسل مقترح للدفع.",
  quality: [
    "كل مشكلة مرتبطة بخطوة",
    "توصيات تناسب السوق المحلي",
  ],
  errors: [
    { when: "لا توجد خطوات", then: "يرفض الإدخال" },
  ],
  collaborators: ["store-auditor", "cart-recovery", "cro-analyst"],
  approval: null,
  dataSources: ["store"],
});
