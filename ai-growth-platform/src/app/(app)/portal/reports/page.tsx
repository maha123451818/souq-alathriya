import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listReports } from "@/lib/data";
import { Badge, Card, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { formatDate } from "@/lib/utils";

export default async function ReportsPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const r = t.portal.reports;
  const reports = await listReports(user.organizationId);
  return (
    <>
      <PageHeader title={r.title} subtitle={r.subtitle} />
      {reports.length === 0 ? (
        <EmptyState icon={<Icon name="report" className="size-7" />} title={r.emptyTitle} body={r.emptyBody} />
      ) : (
        <ul className="grid gap-5">
          {reports.map((rep) => (
            <li key={rep.id}>
              <Card>
                <details className="group" open={rep === reports[0]}>
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-petal text-fuchsia-brand"><Icon name="report" className="size-5" /></span>
                    <div className="flex-1">
                      <h2 className="font-semibold text-ink">{rep.title}</h2>
                      <p className="text-sm text-muted">{rep.period_start && rep.period_end ? `${formatDate(rep.period_start, locale)} – ${formatDate(rep.period_end, locale)}` : ""}</p>
                    </div>
                    <Badge tone={rep.kind === "final" ? "pink" : "neutral"}>{rep.kind === "final" ? r.final : r.weekly}</Badge>
                    {rep.is_demo && <DemoBadge />}
                    <Icon name="plus" className="size-5 text-fuchsia-brand transition group-open:rotate-45" />
                  </summary>
                  <div className="mt-5 grid gap-5 border-t border-line pt-5 md:grid-cols-2">
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-muted">{r.highlights}</h3>
                      <ul className="grid gap-2">{rep.highlights.map((h) => <li key={h} className="flex gap-2 text-ink"><Icon name="check" className="mt-1 size-4 shrink-0 text-fuchsia-brand" />{h}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-muted">{r.next}</h3>
                      <ul className="grid gap-2">{rep.next_steps.map((h) => <li key={h} className="flex gap-2 text-ink"><Icon name="arrow" className="mt-1 size-4 shrink-0 text-muted rtl:-scale-x-100" />{h}</li>)}</ul>
                    </div>
                  </div>
                </details>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
