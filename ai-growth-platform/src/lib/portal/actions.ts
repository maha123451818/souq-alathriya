"use server";

import { revalidatePath } from "next/cache";
import { requireClient } from "@/lib/auth/session";
import * as data from "@/lib/data";
import { ALLOWED_UPLOAD_TYPES, MAX_UPLOAD_BYTES, approvalDecisionSchema, fieldErrors, organizationSchema, productSchema } from "@/lib/validation/schemas";

export type ActionState = { ok?: boolean; errors?: Record<string, string>; values?: Record<string, string> } | undefined;

/** Echo text fields back on error: React resets the form after an action, this refills it. */
const echo = (fd: FormData) => Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;

export async function saveOrganization(_: ActionState, formData: FormData): Promise<ActionState> {
  const { user } = await requireClient();
  const parsed = organizationSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: echo(formData) };
  const v = parsed.data;
  await data.updateOrganization(user.organizationId, {
    name: v.name, industry: v.industry ?? null, website_url: v.website ?? null, instagram_url: v.instagram ?? null,
    tiktok_url: v.tiktok ?? null, whatsapp_number: v.whatsapp ?? null, monthly_ad_budget_sar: v.budget ?? null,
  });
  revalidatePath("/portal", "layout");
  return { ok: true };
}

export async function createProduct(_: ActionState, formData: FormData): Promise<ActionState> {
  const { user } = await requireClient();
  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: echo(formData) };
  await data.addProduct(user.organizationId, parsed.data);
  revalidatePath("/portal/products");
  return { ok: true };
}

export async function removeProduct(formData: FormData) {
  const { user } = await requireClient();
  const id = String(formData.get("id") ?? "");
  if (id) await data.deleteProduct(user.organizationId, id);
  revalidatePath("/portal/products");
}

export async function uploadFile(_: ActionState, formData: FormData): Promise<ActionState> {
  const { user } = await requireClient();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { errors: { file: "required" } };
  if (file.size > MAX_UPLOAD_BYTES) return { errors: { file: "tooLarge" } };
  if (!ALLOWED_UPLOAD_TYPES.includes(file.type)) return { errors: { file: "badType" } };
  try {
    await data.addFile(user.organizationId, file, user.id);
  } catch {
    return { errors: { _: "submit" } };
  }
  revalidatePath("/portal/files");
  return { ok: true };
}

export async function toggleTask(formData: FormData) {
  const { user } = await requireClient();
  await data.setTaskDone(user.organizationId, String(formData.get("id")), formData.get("done") === "1");
  revalidatePath("/portal", "layout");
}

export async function decide(_: ActionState, formData: FormData): Promise<ActionState> {
  const { user } = await requireClient();
  if (user.memberRole !== "client_owner") return { errors: { _: "ownerOnly" } };
  const parsed = approvalDecisionSchema.safeParse({ decision: formData.get("decision"), comment: formData.get("comment") || undefined });
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values: echo(formData) };
  try {
    await data.decideApproval(user.organizationId, String(formData.get("id")), parsed.data.decision, parsed.data.comment, user.name);
  } catch (e) {
    return { errors: { _: e instanceof Error ? e.message : "submit" } };
  }
  revalidatePath("/portal", "layout");
  return { ok: true };
}
