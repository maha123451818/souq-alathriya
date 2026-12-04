import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getAuditReport } from "@/lib/data";
import { Badge, Card, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { priorityTone } from "@/lib/labels";

export default async function AuditReportPage() {
  const { user } = await requireClient();
  const { t } = await getDictionary();
  const a = t.portal.audit;
  const report = await getAuditReport(user.organizationId);
  if (!report) return (<><PageHeader title={a.title} subtitle={a.subtitle} /><EmptyState title={t.common.emptyTitle} /></>);
  const order = { high: 0, medium: 1, low: 2 };
  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} actions={report.is_demo ? <DemoBadge /> : undefined} />
      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <div className="grid content-start gap-6">
          <Card className="grid place-items-center p-8 text-center">
            <div className="relative grid size-40 place-items-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="52" fill="none" stroke="#ecebf7" strokeWidth="12" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="url(#g)" strokeWidth="12" strokeLinecap="round" pathLength={100} strokeDasharray={`${report.score} 100`} />
                <defs><linearGradient id="g"><stop offset="0" stopColor="#211e5c" /><stop offset="1" stopColor="#8b85d6" /></linearGradient></defs>
              </svg>
              <span className="text-5xl font-bold text-ink">{report.score}</span>
            </div>
            <p className="mt-2 text-sm text-muted">/ 100</p>
          </Card>
          <Card>
            <h2 className="mb-3 font-semibold text-ink">{a.strengths}</h2>
            <ul className="grid gap-2">
              {report.strengths.map((s) => (
                <li key={s} className="flex gap-2 text-ink-soft"><Icon name="check" className="mt-1 size-4 shrink-0 text-ok" />{s}</li>
              ))}
            </ul>
          </Card>
        </div>
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-ink">{a.issues}</h2>
          <ol className="grid gap-3">
            {[...report.issues].sort((x, y) => order[x.priority] - order[y.priority]).map((issue) => (
              <li key={issue.title} className="rounded-2xl border border-line p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-ink">{issue.title}</h3>
                  <Badge tone={priorityTone[issue.priority]}>{a.priority}: {a[issue.priority]}</Badge>
                </div>
                <p className="mt-1.5 text-ink-soft">{issue.detail}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}
