import { z } from "zod";

// Error codes map to dictionary keys in common.* (required, invalidPhone, invalidEmail, invalidUrl).
const required = (max = 200) => z.string().trim().min(1, "required").max(max, "required");
const optional = (max = 500) => z.string().trim().max(max).optional().or(z.literal("")).transform((v) => v || undefined);
export const saudiPhone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^\+?966/, "0"))
  .pipe(z.string().regex(/^05\d{8}$/, "invalidPhone"));
const optionalEmail = z.union([z.literal(""), z.email("invalidEmail")]).optional().transform((v) => v || undefined);
const optionalUrl = z
  .union([z.literal(""), z.url({ protocol: /^https?$/, error: "invalidUrl" })])
  .optional()
  .transform((v) => v || undefined);

export const channelValues = ["instagram", "tiktok", "whatsapp", "snapchat", "store", "other"] as const;

export const auditRequestSchema = z.object({
  businessName: required(120),
  contactName: required(80),
  phone: saudiPhone,
  email: optionalEmail,
  industry: required(80),
  productsSummary: required(1000),
  bestSeller: optional(200),
  audience: required(1000),
  channels: z.array(z.enum(channelValues)).min(1, "required"),
  storeUrl: optionalUrl,
  instagram: optional(200),
  tiktok: optional(200),
  budget: required(80),
  goals: required(1000),
  consent: z.literal(true, { error: "required" }),
});
export type AuditRequestInput = z.infer<typeof auditRequestSchema>;

/** Fields validated at each step of the audit form. */
export const auditSteps: (keyof AuditRequestInput)[][] = [
  ["businessName", "contactName", "phone", "email", "industry"],
  ["productsSummary", "bestSeller"],
  ["audience", "channels"],
  ["storeUrl", "instagram", "tiktok"],
  ["budget", "goals", "consent"],
];

export const contactSchema = z
  .object({
    name: required(80),
    phone: z.union([z.literal(""), saudiPhone]).optional(),
    email: optionalEmail,
    message: required(2000),
  })
  .refine((v) => Boolean(v.phone) || Boolean(v.email), { message: "phoneOrEmail", path: ["phone"] });

export const productSchema = z.object({
  name: required(120),
  price: z.coerce.number({ error: "required" }).min(0, "required").max(1_000_000, "required"),
  url: optionalUrl,
  category: optional(60),
  description: optional(1000),
});

export const organizationSchema = z.object({
  name: required(120),
  industry: optional(80),
  website: optionalUrl,
  instagram: optional(200),
  tiktok: optional(200),
  whatsapp: z.union([z.literal(""), saudiPhone]).optional().transform((v) => v || undefined),
  budget: z.union([z.literal(""), z.coerce.number().min(0).max(10_000_000)]).optional().transform((v) => (v === "" || v === undefined ? undefined : Number(v))),
});

export const approvalDecisionSchema = z
  .object({
    decision: z.enum(["approved", "rejected", "changes_requested"]),
    comment: z.string().trim().max(1000).optional(),
  })
  .refine((v) => v.decision !== "changes_requested" || Boolean(v.comment), { message: "commentRequired", path: ["comment"] });

export const ALLOWED_UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "_");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
