import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const audienceTargeting = defineSkill({
  id: "audience-targeting",
  version: "1.0.0",
  name: "Audience Targeting",
  nameAr: "استهداف الجمهور",
  category: "acquisition",
  description: {
    ar: "يحوّل الشخصيات إلى جماهير قابلة للتنفيذ على كل منصة: اهتمامات، مدن، أعمار، وجماهير مشابهة.",
    en: "Turns personas into platform-ready audiences: interests, cities, ages and lookalikes.",
  },
  input: businessContext.extend({ personas: z.string(), platforms: z.array(z.enum(["meta", "tiktok", "google", "snapchat"])).min(1), hasCustomerList: z.boolean().default(false) }),
  steps: [
    "قراءة الشخصيات",
    "تحويل كل شخصية إلى معايير لكل منصة",
    "اقتراح جماهير مشابهة إن توفرت قائمة عملاء بموافقة",
    "تحديد الاستبعادات",
  ],
  instructions: `Map each persona to targeting per platform: locations (Saudi cities/regions), age range, interests/keywords, exclusions.
Suggest lookalike/custom audiences only if hasCustomerList is true, and note that customer lists may be uploaded only with customer consent and per platform policy. Never target sensitive categories (health conditions, religion, etc.).`,
  output: z.object({ audiences: z.array(z.object({ persona: z.string(), platform: z.string(), locations: z.array(z.string()), ageRange: z.string(), interests: z.array(z.string()), exclusions: z.array(z.string()) })), lookalikes: z.array(z.string()), ...meta }),
  outputFormat: "جمهور لكل شخصية ومنصة (مواقع، أعمار، اهتمامات، استبعادات) وجماهير مشابهة.",
  quality: [
    "لا استهداف لفئات حساسة",
    "مرتبط بشخصيات حقيقية",
    "الجماهير المشابهة فقط بقائمة بموافقة",
  ],
  errors: [
    { when: "لا شخصيات", then: "يطلب تشغيل Customer Persona أولاً" },
  ],
  collaborators: ["customer-persona", "meta-ads-strategist", "tiktok-ads-strategist", "retargeting-automation"],
  approval: null,
  dataSources: ["client_input", "crm"],
});
