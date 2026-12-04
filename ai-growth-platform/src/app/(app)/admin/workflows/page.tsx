import { getDictionary } from "@/i18n/server";
import { getSession } from "@/lib/auth/session";
import { adminListWorkflows } from "@/lib/data";
import { setWorkflowActive } from "@/lib/admin/actions";
import { isN8nConfigured } from "@/lib/n8n/client";
import { Badge, Button, Card, FormMessageInline, PageHeader } from "@/components/ui";
import { RunNowButton } from "@/components/admin/run-now";
import { formatDate } from "@/lib/utils";
import { runTone } from "@/lib/labels";

export default async function WorkflowsPage() {
  const { t, locale } = await getDictionary();
  const w = t.admin.workflows;
  const session = await getSession();
  const isAdmin = session?.user.role === "admin";
  const workflows = await adminListWorkflows();
  const n8n = isN8nConfigured();
  const ar = locale === "ar";
  const messages = {
    started: ar ? "أُرسل إلى n8n" : "Sent to n8n",
    n8n_not_configured: w.n8nMissing,
    n8n_unreachable: ar ? "تعذّر الوصول إلى n8n" : "n8n unreachable",
  };
  return (
    <>
      <PageHeader title={w.title} subtitle={w.subtitle} actions={<Badge tone={n8n ? "warn" : "neutral"}>{w.n8nStatus}: {n8n ? t.common.configuredUntested : t.common.notConfigured}</Badge>} />
      {!n8n && <FormMessageInline>{w.n8nMissing}</FormMessageInline>}
      <ul className="grid gap-4 lg:grid-cols-2">
        {workflows.map((wf) => (
          <li key={wf.id}>
            <Card className="grid h-full gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-ink" dir="ltr">{wf.name}</h2>
                  <p className="mt-1 text-sm text-muted" dir="ltr">{wf.description}</p>
                </div>
                <Badge tone={wf.is_active ? "ok" : "neutral"}>{wf.is_active ? w.active : w.inactive}</Badge>
              </div>
              <p className="text-sm text-muted">
                {w.lastRun}: {wf.last_run_at ? formatDate(wf.last_run_at, locale, true) : "—"}{" "}
                {wf.last_status && <Badge tone={runTone[wf.last_status]}>{wf.last_status}</Badge>}
              </p>
              {isAdmin && (
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <form action={setWorkflowActive}>
                    <input type="hidden" name="id" value={wf.id} />
                    <input type="hidden" name="active" value={wf.is_active ? "0" : "1"} />
                    <Button size="sm" variant={wf.is_active ? "danger" : "primary"}>{wf.is_active ? w.deactivate : w.activate}</Button>
                  </form>
                  <RunNowButton id={wf.id} label={ar ? "تشغيل الآن" : "Run now"} messages={messages} />
                </div>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
