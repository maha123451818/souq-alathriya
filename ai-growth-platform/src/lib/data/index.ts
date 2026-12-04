import "server-only";
import { isSupabaseConfigured, supabaseServer } from "@/lib/supabase/server";
import { demoId, demoStore } from "@/lib/demo/store";
import type {
  ActivityEntry, Ad, AdminOrgRow, Analytics, Approval, ApprovalStatus, AuditReport, AuditRequest, Campaign, FileAsset,
  Integration, Organization, Plan, Product, Project, Report, SkillRun, StaffMember, Strategy, Task, Workflow,
} from "@/lib/types";

/**
 * Data access layer. Every function works in two modes:
 *  - demo: in-memory store with records flagged is_demo
 *  - live: Supabase, as the signed-in user, so RLS isolates each organization
 * The live branch has not been run against a real Supabase project yet.
 */
const live = isSupabaseConfigured;

async function db() {
  return supabaseServer();
}

// Supabase rows are untyped here (no generated types yet); callers cast to the app types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function must(result: { data: unknown; error: { message: string } | null }): any {
  if (result.error) throw new Error(result.error.message);
  return result.data;
}

// ---------- Organization ----------
export async function getOrganization(orgId: string): Promise<Organization | null> {
  if (!live()) return demoStore().organizations.find((o) => o.id === orgId) ?? null;
  const supabase = await db();
  const org = must(await supabase.from("organizations").select("*").eq("id", orgId).maybeSingle());
  if (!org) return null;
  const sub = must(await supabase.from("subscriptions").select("plan_id").eq("organization_id", orgId).order("created_at", { ascending: false }).limit(1).maybeSingle());
  return { ...org, plan_id: sub?.plan_id ?? null, assigned_staff: null } as Organization;
}

export async function updateOrganization(orgId: string, patch: Partial<Organization>) {
  if (!live()) {
    const org = demoStore().organizations.find((o) => o.id === orgId);
    if (org) Object.assign(org, patch);
    await logActivity(orgId, "organization.updated", "تحديث بيانات المؤسسة");
    return;
  }
  const supabase = await db();
  must(await supabase.from("organizations").update(patch).eq("id", orgId).select("id"));
  await logActivity(orgId, "organization.updated", "تحديث بيانات المؤسسة");
}

export async function getIntegrations(orgId: string): Promise<Integration[]> {
  if (!live()) return demoStore().integrations[orgId] ?? [];
  const supabase = await db();
  return must(await supabase.from("integrations").select("provider, status, last_error").eq("organization_id", orgId)) as Integration[];
}

// ---------- Products & files ----------
export async function listProducts(orgId: string): Promise<Product[]> {
  if (!live()) return demoStore().products.filter((p) => p.organization_id === orgId);
  const supabase = await db();
  return must(await supabase.from("products").select("*").eq("organization_id", orgId).order("created_at", { ascending: false })) as Product[];
}

export async function addProduct(orgId: string, input: { name: string; price: number; url?: string; category?: string; description?: string }) {
  const row = { organization_id: orgId, name: input.name, price_sar: input.price, product_url: input.url ?? null, category: input.category ?? null, description: input.description ?? null };
  if (!live()) {
    demoStore().products.unshift({ ...row, id: demoId("pr"), image_path: null, is_demo: true, created_at: new Date().toISOString() });
  } else {
    const supabase = await db();
    must(await supabase.from("products").insert(row).select("id"));
  }
  await logActivity(orgId, "product.created", `إضافة منتج: ${input.name}`);
}

export async function deleteProduct(orgId: string, productId: string) {
  if (!live()) {
    const s = demoStore();
    s.products = s.products.filter((p) => !(p.id === productId && p.organization_id === orgId));
  } else {
    const supabase = await db();
    must(await supabase.from("products").delete().eq("id", productId).eq("organization_id", orgId).select("id"));
  }
  await logActivity(orgId, "product.deleted", "حذف منتج");
}

export async function listFiles(orgId: string): Promise<FileAsset[]> {
  if (!live()) return demoStore().files.filter((f) => f.organization_id === orgId);
  const supabase = await db();
  const rows = must(await supabase.from("product_assets").select("id, organization_id, storage_path, mime_type, size_bytes, created_at").eq("organization_id", orgId).order("created_at", { ascending: false })) as {
    id: string; organization_id: string; storage_path: string; mime_type: string; size_bytes: number; created_at: string;
  }[];
  return rows.map((r) => ({ ...r, name: r.storage_path.split("/").pop() ?? r.storage_path, is_demo: false }));
}

export async function addFile(orgId: string, file: File, userId: string) {
  if (!live()) {
    demoStore().files.unshift({ id: demoId("f"), organization_id: orgId, name: file.name, mime_type: file.type, size_bytes: file.size, created_at: new Date().toISOString(), is_demo: true });
  } else {
    const supabase = await db();
    const safe = file.name.replace(/[^\w.\-]+/g, "_").slice(-80);
    const path = `${orgId}/${Date.now()}-${safe}`;
    const up = await supabase.storage.from("org-assets").upload(path, file, { contentType: file.type, upsert: false });
    if (up.error) throw new Error(up.error.message);
    must(await supabase.from("product_assets").insert({ organization_id: orgId, storage_path: path, mime_type: file.type, size_bytes: file.size, uploaded_by: userId }).select("id"));
  }
  await logActivity(orgId, "file.uploaded", `رفع ملف: ${file.name}`);
}

// ---------- Program ----------
export async function getProject(orgId: string): Promise<Project | null> {
  if (!live()) return demoStore().projects.find((p) => p.organization_id === orgId) ?? null;
  const supabase = await db();
  const p = must(await supabase.from("projects").select("*").eq("organization_id", orgId).order("created_at", { ascending: false }).limit(1).maybeSingle()) as Omit<Project, "current_day"> | null;
  if (!p) return null;
  const day = p.start_date ? Math.min(30, Math.max(0, Math.floor((Date.now() - new Date(p.start_date).getTime()) / 86_400_000) + 1)) : 0;
  return { ...p, current_day: day };
}

export async function listTasks(orgId: string): Promise<Task[]> {
  if (!live()) return demoStore().tasks.filter((t) => t.organization_id === orgId);
  const supabase = await db();
  return must(await supabase.from("tasks").select("id, organization_id, title, day_number, phase, owner, status").eq("organization_id", orgId).order("day_number")) as Task[];
}

export async function setTaskDone(orgId: string, taskId: string, done: boolean) {
  const status = done ? "done" : "todo";
  if (!live()) {
    const t = demoStore().tasks.find((x) => x.id === taskId && x.organization_id === orgId && x.owner === "client");
    if (t) t.status = status;
  } else {
    const supabase = await db();
    must(await supabase.from("tasks").update({ status }).eq("id", taskId).eq("organization_id", orgId).eq("owner", "client").select("id"));
  }
  await logActivity(orgId, `task.${status}`, "تحديث حالة مهمة");
}

export async function getAuditReport(orgId: string): Promise<AuditReport | null> {
  if (!live()) return demoStore().auditReport[orgId] ?? null;
  const supabase = await db();
  const r = must(await supabase.from("reports").select("content").eq("organization_id", orgId).eq("kind", "audit").not("published_at", "is", null).order("published_at", { ascending: false }).limit(1).maybeSingle()) as { content: AuditReport } | null;
  return r ? { ...r.content, is_demo: false } : null;
}

export async function getStrategy(orgId: string): Promise<Strategy | null> {
  if (!live()) return demoStore().strategy[orgId] ?? null;
  const supabase = await db();
  const r = must(await supabase.from("reports").select("content").eq("organization_id", orgId).eq("kind", "strategy").not("published_at", "is", null).order("published_at", { ascending: false }).limit(1).maybeSingle()) as { content: Strategy } | null;
  return r ? { ...r.content, is_demo: false } : null;
}

// ---------- Content, approvals, campaigns ----------
export async function listAds(orgId: string): Promise<Ad[]> {
  if (!live()) return demoStore().ads.filter((a) => a.organization_id === orgId);
  const supabase = await db();
  const rows = must(await supabase.from("ads").select("*, campaigns(channel), products(name)").eq("organization_id", orgId).order("created_at", { ascending: false })) as (Ad & { campaigns?: { channel: Ad["channel"] } | null; products?: { name: string } | null })[];
  return rows.map((r) => ({ ...r, channel: r.campaigns?.channel ?? "other", product_name: r.products?.name ?? null }));
}

export async function listApprovals(orgId: string): Promise<Approval[]> {
  if (!live()) return [...demoStore().approvals.filter((a) => a.organization_id === orgId)].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const supabase = await db();
  return must(await supabase.from("approvals").select("*").eq("organization_id", orgId).order("created_at", { ascending: false })) as Approval[];
}

/** Records a client's decision. The database trigger re-checks that the actor owns the organization. */
export async function decideApproval(orgId: string, approvalId: string, decision: Exclude<ApprovalStatus, "pending">, comment: string | undefined, actor: string) {
  if (!live()) {
    const s = demoStore();
    const a = s.approvals.find((x) => x.id === approvalId && x.organization_id === orgId);
    if (!a) throw new Error("not_found");
    if (a.status !== "pending" && a.status !== "changes_requested") throw new Error("already_decided");
    a.status = decision;
    a.comment = comment ?? null;
    a.decided_at = new Date().toISOString();
    const ad = s.ads.find((x) => x.id === a.ref_id);
    if (ad) ad.approval_status = decision;
    s.activity.unshift({ id: demoId("a"), organization_id: orgId, actor, action: `approval.${decision}`, detail: `${a.title}${comment ? ` — ${comment}` : ""}`, created_at: a.decided_at });
    return;
  }
  const supabase = await db();
  const row = must(await supabase.from("approvals").select("ref_table, ref_id, status").eq("id", approvalId).eq("organization_id", orgId).maybeSingle()) as { ref_table: string; ref_id: string; status: ApprovalStatus } | null;
  if (!row) throw new Error("not_found");
  if (row.status !== "pending" && row.status !== "changes_requested") throw new Error("already_decided");
  must(await supabase.from("approvals").update({ status: decision, comment: comment ?? null }).eq("id", approvalId).select("id"));
  if (row.ref_table === "ads") must(await supabase.from("ads").update({ approval_status: decision }).eq("id", row.ref_id).select("id"));
}

export async function listCampaigns(orgId: string): Promise<Campaign[]> {
  if (!live()) return demoStore().campaigns.filter((c) => c.organization_id === orgId);
  const supabase = await db();
  return must(await supabase.from("campaigns").select("*").eq("organization_id", orgId).order("created_at", { ascending: false })) as Campaign[];
}

// ---------- Results ----------
export async function getAnalytics(orgId: string): Promise<Analytics> {
  if (!live()) return demoStore().analytics[orgId] ?? { source: "none", daily: [], byChannel: [] };
  const supabase = await db();
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const events = must(await supabase.from("analytics_events").select("event_name, source, value_sar, occurred_at, data_source").eq("organization_id", orgId).gte("occurred_at", since)) as {
    event_name: string; source: Analytics["byChannel"][number]["channel"] | null; value_sar: number | null; occurred_at: string; data_source: Analytics["source"];
  }[];
  if (!events.length) return { source: "none", daily: [], byChannel: [] };
  const byDay = new Map<string, { visits: number; leads: number; orders: number; revenue: number }>();
  const byChannel = new Map<string, { visits: number; orders: number }>();
  for (const e of events) {
    const d = e.occurred_at.slice(0, 10);
    const day = byDay.get(d) ?? { visits: 0, leads: 0, orders: 0, revenue: 0 };
    const ch = byChannel.get(e.source ?? "other") ?? { visits: 0, orders: 0 };
    if (e.event_name === "visit") { day.visits++; ch.visits++; }
    if (e.event_name === "lead") day.leads++;
    if (e.event_name === "purchase") { day.orders++; day.revenue += Number(e.value_sar ?? 0); ch.orders++; }
    byDay.set(d, day);
    byChannel.set(e.source ?? "other", ch);
  }
  return {
    source: events[0].data_source,
    daily: [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, v]) => ({ date, ...v })),
    byChannel: [...byChannel.entries()].map(([channel, v]) => ({ channel: channel as Analytics["byChannel"][number]["channel"], ...v })),
  };
}

export async function listReports(orgId: string): Promise<Report[]> {
  if (!live()) return demoStore().reports.filter((r) => r.organization_id === orgId);
  const supabase = await db();
  const rows = must(await supabase.from("reports").select("*").eq("organization_id", orgId).in("kind", ["weekly", "final"]).not("published_at", "is", null).order("published_at", { ascending: false })) as (Report & { content: { highlights?: string[]; next_steps?: string[] } })[];
  return rows.map((r) => ({ ...r, highlights: r.content?.highlights ?? [], next_steps: r.content?.next_steps ?? [] }));
}

export async function listActivity(orgId: string): Promise<ActivityEntry[]> {
  if (!live()) return demoStore().activity.filter((a) => a.organization_id === orgId);
  const supabase = await db();
  const rows = must(await supabase.from("activity_log").select("id, organization_id, action, entity, detail, created_at, profiles(full_name)").eq("organization_id", orgId).order("created_at", { ascending: false }).limit(200)) as {
    id: number; organization_id: string; action: string; detail: Record<string, unknown> | null; created_at: string; profiles?: { full_name: string } | null;
  }[];
  return rows.map((r) => ({ id: String(r.id), organization_id: r.organization_id, actor: r.profiles?.full_name ?? "النظام", action: r.action, detail: String(r.detail?.text ?? r.detail?.comment ?? ""), created_at: r.created_at }));
}

async function logActivity(orgId: string, action: string, text: string) {
  if (!live()) {
    demoStore().activity.unshift({ id: demoId("a"), organization_id: orgId, actor: "نورة", action, detail: text, created_at: new Date().toISOString() });
    return;
  }
  const supabase = await db();
  const { data } = await supabase.auth.getUser();
  await supabase.from("activity_log").insert({ organization_id: orgId, actor_id: data.user?.id, action, detail: { text } });
}

// ---------- Public intake ----------
export async function createAuditRequest(input: Omit<AuditRequest, "id" | "status" | "created_at">): Promise<string> {
  if (!live()) {
    const id = demoId("req");
    demoStore().auditRequests.unshift({ ...input, id, status: "new", created_at: new Date().toISOString() });
    return id;
  }
  const supabase = await db();
  const id = crypto.randomUUID();
  must(await supabase.from("audit_requests").insert({ id, ...input }));
  return id;
}

export async function createContactMessage(input: { name: string; phone?: string; email?: string; message: string }) {
  if (!live()) {
    demoStore().contactMessages.unshift({ id: demoId("msg"), name: input.name, phone: input.phone ?? null, email: input.email ?? null, message: input.message, created_at: new Date().toISOString() });
    return;
  }
  const supabase = await db();
  must(await supabase.from("contact_messages").insert({ name: input.name, phone: input.phone ?? null, email: input.email ?? null, message: input.message }));
}

export async function listPublishedCaseStudies(): Promise<{ id: string; title: string; summary: string; metrics: { label: string; value: string; source: string }[] }[]> {
  if (!live()) return []; // nothing verified exists in demo mode
  const supabase = await db();
  return must(await supabase.from("case_studies").select("id, title, summary, metrics").eq("verified", true).eq("client_consent", true).not("published_at", "is", null)) as never;
}

// ---------- Admin ----------
export async function adminListOrganizations(): Promise<AdminOrgRow[]> {
  if (!live()) {
    const s = demoStore();
    return s.organizations.map((o) => {
      const p = s.projects.find((x) => x.organization_id === o.id);
      return { ...o, members: 1, phase: p?.current_phase ?? 0, project_status: p?.status ?? null };
    });
  }
  const supabase = await db();
  const rows = must(await supabase.from("organizations").select("*, organization_members(count), projects(current_phase, status), subscriptions(plan_id)").order("created_at", { ascending: false })) as (Organization & {
    organization_members: { count: number }[]; projects: { current_phase: number; status: Project["status"] }[]; subscriptions: { plan_id: string }[];
  })[];
  return rows.map((r) => ({ ...r, plan_id: r.subscriptions?.[0]?.plan_id ?? null, assigned_staff: null, members: r.organization_members?.[0]?.count ?? 0, phase: r.projects?.[0]?.current_phase ?? 0, project_status: r.projects?.[0]?.status ?? null }));
}

export async function adminListProjects(): Promise<(Project & { organization_name: string })[]> {
  if (!live()) {
    const s = demoStore();
    return s.projects.map((p) => ({ ...p, organization_name: s.organizations.find((o) => o.id === p.organization_id)?.name ?? "" }));
  }
  const supabase = await db();
  const rows = must(await supabase.from("projects").select("*, organizations(name)").order("created_at", { ascending: false })) as (Omit<Project, "current_day"> & { organizations: { name: string } | null })[];
  return rows.map((p) => ({ ...p, current_day: p.start_date ? Math.min(30, Math.floor((Date.now() - new Date(p.start_date).getTime()) / 86_400_000) + 1) : 0, organization_name: p.organizations?.name ?? "" }));
}

export async function adminListRuns(): Promise<SkillRun[]> {
  if (!live()) return [...demoStore().skillRuns].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const supabase = await db();
  const rows = must(await supabase.from("skill_runs").select("*, organizations(name)").order("created_at", { ascending: false }).limit(200)) as (SkillRun & { organizations: { name: string } | null; started_at: string | null; finished_at: string | null })[];
  return rows.map((r) => ({ ...r, organization_name: r.organizations?.name ?? "", is_demo: false, duration_ms: r.started_at && r.finished_at ? new Date(r.finished_at).getTime() - new Date(r.started_at).getTime() : null }));
}

export async function adminReviewRun(runId: string, review: "accepted" | "rejected", reviewerId: string) {
  if (!live()) {
    const r = demoStore().skillRuns.find((x) => x.id === runId);
    if (r) r.review_status = review;
    return;
  }
  const supabase = await db();
  must(await supabase.from("skill_runs").update({ review_status: review, reviewed_by: reviewerId }).eq("id", runId).select("id"));
}

export async function adminListWorkflows(): Promise<Workflow[]> {
  if (!live()) return demoStore().workflows;
  const supabase = await db();
  const rows = must(await supabase.from("workflows").select("*, workflow_runs(status, started_at)").order("id")) as (Workflow & { workflow_runs: { status: Workflow["last_status"]; started_at: string }[] })[];
  return rows.map((w) => {
    const last = [...(w.workflow_runs ?? [])].sort((a, b) => b.started_at.localeCompare(a.started_at))[0];
    return { id: w.id, name: w.name, description: w.description ?? "", is_active: w.is_active, last_run_at: last?.started_at ?? null, last_status: last?.status ?? null };
  });
}

export async function adminSetWorkflowActive(id: string, active: boolean) {
  if (!live()) {
    const w = demoStore().workflows.find((x) => x.id === id);
    if (w) w.is_active = active;
    return;
  }
  const supabase = await db();
  must(await supabase.from("workflows").update({ is_active: active, updated_at: new Date().toISOString() }).eq("id", id).select("id"));
}

export async function adminSkillStates(): Promise<Record<string, boolean>> {
  if (!live()) return demoStore().skillsEnabled;
  const supabase = await db();
  const rows = must(await supabase.from("skills").select("id, is_enabled")) as { id: string; is_enabled: boolean }[];
  return Object.fromEntries(rows.map((r) => [r.id, r.is_enabled]));
}

export async function adminSetSkillEnabled(id: string, enabled: boolean) {
  if (!live()) {
    demoStore().skillsEnabled[id] = enabled;
    return;
  }
  const supabase = await db();
  must(await supabase.from("skills").update({ is_enabled: enabled, updated_at: new Date().toISOString() }).eq("id", id).select("id"));
}

export async function adminListPlans(): Promise<Plan[]> {
  if (!live()) return demoStore().plans;
  const supabase = await db();
  const rows = must(await supabase.from("plans").select("id, name_en, monthly_price_sar, features, is_active, subscriptions(count)").order("sort_order")) as {
    id: string; name_en: string; monthly_price_sar: number | null; features: string[]; is_active: boolean; subscriptions: { count: number }[];
  }[];
  return rows.map((r) => ({ id: r.id, name: r.name_en, monthly_price_sar: r.monthly_price_sar, features: r.features, is_active: r.is_active, subscribers: r.subscriptions?.[0]?.count ?? 0 }));
}

export async function adminListStaff(): Promise<StaffMember[]> {
  if (!live()) return demoStore().staff;
  const supabase = await db();
  const rows = must(await supabase.from("profiles").select("id, full_name, platform_role").in("platform_role", ["staff", "admin"])) as { id: string; full_name: string; platform_role: StaffMember["role"] }[];
  return rows.map((r) => ({ id: r.id, name: r.full_name, email: "", role: r.platform_role, organizations: [], is_demo: false }));
}

export async function adminListAuditRequests(): Promise<AuditRequest[]> {
  if (!live()) return demoStore().auditRequests;
  const supabase = await db();
  return must(await supabase.from("audit_requests").select("*").order("created_at", { ascending: false }).limit(200)) as AuditRequest[];
}

export async function adminRevenue(): Promise<{ mrr: number; byPlan: { plan: string; amount: number; count: number }[]; isDemo: boolean }> {
  const plans = await adminListPlans();
  if (!live()) {
    const s = demoStore();
    const custom = 12000; // demo amount for the custom-priced Advanced plan
    const byPlan = plans.map((p) => {
      const count = s.organizations.filter((o) => o.plan_id === p.id).length;
      return { plan: p.name, count, amount: count * (p.monthly_price_sar ?? custom) };
    });
    return { mrr: byPlan.reduce((sum, p) => sum + p.amount, 0), byPlan, isDemo: true };
  }
  const supabase = await db();
  const subs = must(await supabase.from("subscriptions").select("plan_id, amount_sar, status").eq("status", "active")) as { plan_id: string; amount_sar: number | null }[];
  const byPlan = plans.map((p) => {
    const mine = subs.filter((s) => s.plan_id === p.id);
    return { plan: p.name, count: mine.length, amount: mine.reduce((sum, s) => sum + Number(s.amount_sar ?? 0), 0) };
  });
  return { mrr: byPlan.reduce((sum, p) => sum + p.amount, 0), byPlan, isDemo: false };
}
