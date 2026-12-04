import "server-only";
import { isSupabaseConfigured, supabaseService } from "@/lib/supabase/server";
import { demoId, demoStore } from "@/lib/demo/store";
import type { ApprovalKind } from "@/skills";
import type { SkillRun } from "@/lib/types";

/**
 * Persistence for the skill engine. Uses the service-role client because runs can
 * be triggered by n8n (no user session). Callers MUST authorize first.
 */
const live = isSupabaseConfigured;

function service() {
  const s = supabaseService();
  if (!s) throw new Error("SUPABASE_SERVICE_ROLE_KEY is required to record skill runs in live mode");
  return s;
}

export async function isSkillEnabled(skillId: string): Promise<boolean> {
  if (!live()) return demoStore().skillsEnabled[skillId] ?? true;
  const { data } = await service().from("skills").select("is_enabled").eq("id", skillId).maybeSingle();
  return data?.is_enabled ?? true;
}

export async function startRun(r: { orgId: string; skillId: string; triggeredBy: SkillRun["triggered_by"]; userId?: string | null; input: Record<string, unknown> }): Promise<string> {
  const now = new Date().toISOString();
  if (!live()) {
    const store = demoStore();
    const id = demoId("run");
    const org = store.organizations.find((o) => o.id === r.orgId);
    store.skillRuns.unshift({
      id, organization_id: r.orgId, organization_name: org?.name ?? "", skill_id: r.skillId, status: "running", triggered_by: r.triggeredBy,
      input: r.input, output: null, error_code: null, review_status: null, created_at: now, duration_ms: null, is_demo: true,
    });
    return id;
  }
  const { data, error } = await service()
    .from("skill_runs")
    .insert({ organization_id: r.orgId, skill_id: r.skillId, status: "running", triggered_by: r.triggeredBy, triggered_by_user: r.userId ?? null, input: r.input, started_at: now })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return data.id as string;
}

export async function finishRun(
  runId: string,
  result:
    | { status: "succeeded"; output: Record<string, unknown>; model: string; tokensIn: number; tokensOut: number }
    | { status: "failed"; errorCode: string; errorMessage: string },
) {
  const finished = new Date().toISOString();
  if (!live()) {
    const run = demoStore().skillRuns.find((x) => x.id === runId);
    if (!run) return;
    run.status = result.status;
    run.duration_ms = Date.now() - new Date(run.created_at).getTime();
    if (result.status === "succeeded") {
      run.output = result.output;
      run.review_status = "pending";
    } else run.error_code = result.errorCode;
    return;
  }
  const patch =
    result.status === "succeeded"
      ? { status: "succeeded", output: result.output, model: result.model, tokens_in: result.tokensIn, tokens_out: result.tokensOut, review_status: "pending", finished_at: finished }
      : { status: "failed", error_code: result.errorCode, error_message: result.errorMessage, finished_at: finished };
  const { error } = await service().from("skill_runs").update(patch).eq("id", runId);
  if (error) throw new Error(error.message);
}

export async function requestApproval(a: { orgId: string; kind: ApprovalKind; refId: string; title: string; summary: string; userId?: string | null }) {
  if (!live()) {
    demoStore().approvals.unshift({
      id: demoId("apr"), organization_id: a.orgId, kind: a.kind, ref_id: a.refId, title: a.title, summary: a.summary,
      status: "pending", comment: null, decided_at: null, created_at: new Date().toISOString(),
    });
    return;
  }
  const { error } = await service()
    .from("approvals")
    .insert({ organization_id: a.orgId, kind: a.kind, ref_table: "skill_runs", ref_id: a.refId, title: a.title, summary: a.summary, requested_by: a.userId ?? null });
  if (error) throw new Error(error.message);
}
