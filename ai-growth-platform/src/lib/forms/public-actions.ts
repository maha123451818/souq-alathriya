"use server";

import { auditRequestSchema, contactSchema, fieldErrors } from "@/lib/validation/schemas";
import { createAuditRequest, createContactMessage } from "@/lib/data";

export type FormResult = { ok: true; id?: string } | { ok: false; errors: Record<string, string>; values?: Record<string, string> } | undefined;

const echo = (fd: FormData) => Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;

/** Store-audit intake. Validates on the server again; nothing is sent to the client but an id. */
export async function submitAuditRequest(raw: unknown): Promise<FormResult> {
  const parsed = auditRequestSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };
  const v = parsed.data;
  const extras = [v.bestSeller && `Best seller: ${v.bestSeller}`, v.instagram && `Instagram: ${v.instagram}`, v.tiktok && `TikTok: ${v.tiktok}`]
    .filter(Boolean)
    .join("\n");
  try {
    const id = await createAuditRequest({
      business_name: v.businessName,
      contact_name: v.contactName,
      phone: v.phone,
      email: v.email ?? null,
      industry: v.industry,
      channels: v.channels,
      store_url: v.storeUrl ?? null,
      products_summary: v.productsSummary,
      audience: v.audience,
      monthly_budget_range: v.budget,
      goals: extras ? `${v.goals}\n\n${extras}` : v.goals,
    });
    return { ok: true, id };
  } catch (e) {
    console.error("audit request failed", e);
    return { ok: false, errors: { _: "submit" } };
  }
}

export async function submitContact(_: FormResult, formData: FormData): Promise<FormResult> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error), values: echo(formData) };
  try {
    await createContactMessage({ ...parsed.data, phone: parsed.data.phone || undefined });
    return { ok: true };
  } catch (e) {
    console.error("contact failed", e);
    return { ok: false, errors: { _: "submit" }, values: echo(formData) };
  }
}
