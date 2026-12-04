import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const retargetingAutomation = defineSkill({
  id: "retargeting-automation",
  version: "1.0.0",
  name: "Retargeting Automation",
  nameAr: "أتمتة إعادة الاستهداف",
  category: "acquisition",
  description: {
    ar: "يصمم تسلسلات إعادة الاستهداف حسب سلوك الزائر (شاهد، أضاف للسلة، اشترى) مع مدد وتكرار ورسائل.",
    en: "Designs behaviour-based retargeting sequences (viewed, added to cart, purchased) with windows, frequency and messages.",
  },
  input: businessContext.extend({ pixelVerified: z.boolean(), events: z.array(z.string()).describe("Tracking events confirmed to fire"), monthlyBudget: z.number().nonnegative() }),
  steps: [
    "التحقق من أحداث التتبع المؤكدة",
    "تقسيم الجماهير حسب السلوك ونافذة الوقت",
    "تحديد الرسالة والعرض والتكرار لكل شريحة",
    "تحديد الاستبعادات (من اشترى)",
  ],
  instructions: `Design retargeting segments only from events listed as confirmed. For each: audience rule, window (days), message angle, offer, frequency cap and budget share.
If pixelVerified is false, return no segments and list the tracking that must be fixed first. Always exclude recent purchasers from acquisition offers.`,
  output: z.object({ segments: z.array(z.object({ name: z.string(), rule: z.string(), windowDays: z.number(), message: z.string(), offer: z.string().nullable(), frequencyCap: z.string(), budgetSharePercent: z.number() })), blockedBy: z.array(z.string()), ...meta }),
  outputFormat: "شرائح إعادة الاستهداف (قاعدة، نافذة، رسالة، عرض، تكرار، نسبة ميزانية) أو ما يمنع التنفيذ.",
  quality: [
    "مبني على أحداث مؤكدة فقط",
    "استبعاد المشترين",
    "حد تكرار معقول",
  ],
  errors: [
    { when: "البكسل غير متحقق", then: "يعيد blockedBy ولا شرائح" },
  ],
  collaborators: ["conversion-tracker", "audience-targeting", "cart-recovery"],
  approval: "campaign_launch",
  dataSources: ["ad_platform", "analytics"],
});
