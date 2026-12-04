import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const crmBuilder = defineSkill({
  id: "crm-builder",
  version: "1.0.0",
  name: "CRM Builder",
  nameAr: "بناء نظام العملاء",
  category: "crm",
  description: {
    ar: "يصمم مراحل العملاء والحقول والوسوم وقواعد الانتقال في نظام إدارة العملاء.",
    en: "Designs CRM pipeline stages, fields, tags and movement rules.",
  },
  input: businessContext.extend({ salesProcess: z.string(), team: z.array(z.string()).default([]) }),
  steps: [
    "فهم رحلة البيع الحالية",
    "تعريف المراحل ومعيار دخول كل مرحلة",
    "تعريف الحقول والوسوم",
    "قواعد الانتقال والمسؤول",
    "التنبيهات",
  ],
  instructions: `Design a simple CRM pipeline for this business. Define stages with entry criteria, required fields, tags, movement rules and owner, and alerts for stalled leads.
Store only data needed to sell (data minimisation, per Saudi PDPL); mark consent fields explicitly.`,
  output: z.object({ stages: z.array(z.object({ name: z.string(), entryCriteria: z.string(), owner: z.string() })), fields: z.array(z.object({ name: z.string(), type: z.string(), required: z.boolean(), personalData: z.boolean() })), tags: z.array(z.string()), rules: z.array(z.object({ when: z.string(), then: z.string() })), ...meta }),
  outputFormat: "مراحل بمعايير ومسؤول، حقول (مع تحديد البيانات الشخصية)، وسوم، وقواعد.",
  quality: [
    "حقل الموافقة موجود",
    "أقل قدر من البيانات الشخصية",
    "مراحل قليلة وواضحة",
  ],
  errors: [
    { when: "لا وصف لعملية البيع", then: "يستخدم مساراً افتراضياً ويذكره في assumptions" },
  ],
  collaborators: ["lead-manager", "whatsapp-followup", "cart-recovery"],
  approval: null,
  dataSources: ["client_input"],
});
