import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, finding, meta } from "../shared";

export const storeAuditor = defineSkill({
  id: "store-auditor",
  version: "1.0.0",
  name: "Store Auditor",
  nameAr: "مدقق المتجر",
  category: "conversion",
  description: {
    ar: "يراجع المتجر كاملاً: الثقة، وضوح العرض، الشحن والإرجاع، السرعة، وتجربة الجوال، ويرتب المشاكل بالأولوية.",
    en: "Audits the whole store: trust, offer clarity, shipping/returns, speed and mobile UX, ranked by priority.",
  },
  input: businessContext.extend({ storeUrl: z.string(), pages: z.array(z.object({ url: z.string(), content: z.string() })).min(1), speedReport: z.string().optional() }),
  steps: [
    "قراءة الصفحات الملتقطة",
    "فحص عناصر الثقة (التقييمات، سياسة الإرجاع، وسائل الدفع، معلومات التواصل)",
    "فحص وضوح العرض والأسعار والشحن",
    "فحص تجربة الجوال والسرعة إن توفر تقرير",
    "ترتيب المشاكل وكتابة الإصلاحات",
  ],
  instructions: `You audit an online store for conversion. Use only the captured pages and speed report.
List strengths and issues; each issue cites the page URL and the exact element as evidence, has a priority and a concrete fix.
Check Saudi buyer expectations: Mada/Apple Pay/Tabby/Tamara visibility, Arabic RTL quality, VAT-inclusive prices, delivery times, return policy, WhatsApp contact.`,
  output: z.object({ score: z.number().min(0).max(100).describe("Heuristic, explained in summary"), summary: z.string(), strengths: z.array(z.string()), issues: z.array(finding.extend({ page: z.string(), fix: z.string() })), ...meta }),
  outputFormat: "درجة تقديرية مشروحة، نقاط قوة، ومشاكل مرتبة لكل منها الصفحة والدليل والإصلاح.",
  quality: [
    "كل مشكلة لها دليل من صفحة محددة",
    "الإصلاحات قابلة للتنفيذ",
    "الدرجة موضحة وليست رقماً بلا تفسير",
  ],
  errors: [
    { when: "لا توجد صفحات ملتقطة", then: "يرفض الإدخال (min 1)" },
    { when: "الصفحة فارغة أو محجوبة", then: "يسجلها في missingData" },
  ],
  collaborators: ["product-page-optimizer", "checkout-auditor", "cro-analyst"],
  approval: null,
  dataSources: ["store"],
});
