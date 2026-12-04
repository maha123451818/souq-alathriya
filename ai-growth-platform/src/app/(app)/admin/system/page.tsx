import { getDictionary } from "@/i18n/server";
import { adminListRuns } from "@/lib/data";
import { isSupabaseConfigured, supabaseService } from "@/lib/supabase/server";
import { isAIConfigured, AI_MODEL } from "@/lib/ai/provider";
import { isN8nConfigured } from "@/lib/n8n/client";
import { Badge, Card, PageHeader, Table, Td } from "@/components/ui";
import { BarList } from "@/components/visuals/charts";

export const dynamic = "force-dynamic";

export default async function SystemPage() {
  const { t, locale } = await getDictionary();
  const s = t.admin.system;
  const live = isSupabaseConfigured();
  let db: "ok" | "error" | "not_configured" = "not_configured";
  if (live) {
    const svc = supabaseService();
    db = svc ? ((await svc.from("plans").select("id", { head: true })).error ? "error" : "ok") : "error";
  }
  const runs = await adminListRuns();
  const statuses = ["succeeded", "failed", "running", "queued", "cancelled"] as const;
  const label = { ok: "OK", error: t.common.errorTitle, not_configured: t.common.notConfigured, configured_untested: t.common.configuredUntested };
  const tone = { ok: "ok", error: "err", not_configured: "neutral", configured_untested: "warn" } as const;
  const rows: { name: string; state: keyof typeof label; detail: string }[] = [
    { name: s.mode, state: live ? "ok" : "not_configured", detail: live ? s.liveMode : s.demoMode },
    { name: "Supabase (DB / Auth / Storage)", state: db, detail: live ? (db === "ok" ? "service-role query succeeded" : "SUPABASE_SERVICE_ROLE_KEY / query failed") : "NEXT_PUBLIC_SUPABASE_URL" },
    { name: "AI provider", state: isAIConfigured() ? "configured_untested" : "not_configured", detail: isAIConfigured() ? AI_MODEL : "AI_API_KEY" },
    { name: "n8n", state: isN8nConfigured() ? "configured_untested" : "not_configured", detail: "N8N_BASE_URL, N8N_WEBHOOK_SECRET" },
    { name: "Meta / TikTok / Google Ads", state: "not_configured", detail: "OAuth per organization" },
    { name: "WhatsApp Business", state: "not_configured", detail: "Cloud API per organization" },
    { name: "Google Analytics 4", state: "not_configured", detail: "per organization" },
  ];
  return (
    <>
      <PageHeader title={s.title} subtitle={s.subtitle} />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Table head={[s.service, s.state, s.detail]}>
          {rows.map((r) => (
            <tr key={r.name}>
              <Td className="font-medium text-ink" dir="auto">{r.name}</Td>
              <Td><Badge tone={tone[r.state]}>{label[r.state]}</Badge></Td>
              <Td dir="ltr" className="text-end text-xs">{r.detail}</Td>
            </tr>
          ))}
        </Table>
        <Card>
          <h2 className="mb-5 font-semibold text-ink">{s.runsByStatus}</h2>
          <BarList items={statuses.map((st) => ({ label: st, value: runs.filter((r) => r.status === st).length }))} locale={locale} />
        </Card>
      </div>
    </>
  );
}
