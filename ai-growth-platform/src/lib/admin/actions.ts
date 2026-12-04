"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, requireStaff } from "@/lib/auth/session";
import * as data from "@/lib/data";
import { triggerWorkflow } from "@/lib/n8n/client";
import { getSkill } from "@/skills";

export async function setWorkflowActive(formData: FormData) {
  await requireAdmin();
  await data.adminSetWorkflowActive(String(formData.get("id")), formData.get("active") === "1");
  revalidatePath("/admin/workflows");
}

export type RunNowState = { code?: string } | undefined;
/** Manually starts a workflow in n8n. Reports exactly what n8n answered. */
export async function runWorkflowNow(_: RunNowState, formData: FormData): Promise<RunNowState> {
  await requireAdmin();
  const res = await triggerWorkflow(String(formData.get("id")), { organizationId: formData.get("organizationId") || null, manual: true });
  return { code: res.ok ? "started" : res.code };
}

export async function reviewRun(formData: FormData) {
  const session = await requireStaff();
  const review = formData.get("review") === "accepted" ? "accepted" : "rejected";
  await data.adminReviewRun(String(formData.get("id")), review, session.user.id);
  revalidatePath("/admin", "layout");
}

export async function setSkillEnabled(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  if (!getSkill(id)) return;
  await data.adminSetSkillEnabled(id, formData.get("enabled") === "1");
  revalidatePath("/admin/skills", "layout");
}
