import { z } from "zod";
import { defineSkill } from "../types";
import { businessContext, meta } from "../shared";

export const customerPersona = defineSkill({
  id: "customer-persona",
  version: "1.0.0",
  name: "Customer Persona",
  nameAr: "شخصيات العملاء",
  category: "research",
  description: {
    ar: "يبني 2–4 شخصيات عملاء من بيانات الجمهور والمنتجات، مع الدوافع والاعتراضات ولغة الحديث.",
    en: "Builds 2-4 customer personas with motivations, objections and the words they use.",
  },
  input: businessContext.extend({ customerQuotes: z.array(z.string()).default([]).describe("Real DMs/reviews, anonymised"), knownSegments: z.string().optional() }),
  steps: [
    "جمع إشارات الجمهور من البيانات والاقتباسات",
    "تجميع الإشارات في شرائح",
    "كتابة شخصية لكل شريحة: الدافع، الاعتراض، القناة، لحظة الشراء",
    "استخراج كلمات العملاء الفعلية",
    "ربط كل شخصية بالمنتج الأنسب",
  ],
  instructions: `You build customer personas for a {industry} brand in {market}. Use the audience description and real customer quotes.
Write 2-4 personas. For each: who they are, what triggers a purchase, objections, preferred channel, and phrases they actually use (copy them from the quotes when available; label invented example phrases as "example").
Avoid stereotypes; base every trait on input.`,
  output: z.object({ personas: z.array(z.object({ name: z.string(), profile: z.string(), triggers: z.array(z.string()), objections: z.array(z.string()), channels: z.array(z.string()), phrases: z.array(z.object({ text: z.string(), fromRealQuote: z.boolean() })), bestProduct: z.string() })), ...meta }),
  outputFormat: "2–4 شخصيات، لكل منها المحفزات والاعتراضات والقنوات والعبارات (مع تحديد إن كانت من اقتباس حقيقي).",
  quality: [
    "كل صفة مبنية على مدخلات",
    "العبارات المقتبسة مميزة عن الأمثلة",
    "لا قوالب نمطية",
  ],
  errors: [
    { when: "لا يوجد وصف للجمهور ولا اقتباسات", then: "ينتج شخصية واحدة مبدئية ويضع ذلك في assumptions" },
  ],
  collaborators: ["market-research", "sales-strategy", "ad-copywriter", "audience-targeting"],
  approval: null,
  dataSources: ["client_input", "crm"],
});
