import { getDictionary } from "@/i18n/server";
import { adminListProjects, adminRevenue } from "@/lib/data";
import { Card, DemoBadge, PageHeader, StatCard } from "@/components/ui";
import { BarList } from "@/components/visuals/charts";
import { formatMoney } from "@/lib/utils";

export default async function AdminReportsPage() {
  const { t, locale } = await getDictionary();
  const r = t.admin.reports;
  const [revenue, projects] = await Promise.all([adminRevenue(), adminListProjects()]);
  const demo = revenue.isDemo ? t.common.demo : undefined;
  const statuses = ["onboarding", "active", "paused", "completed", "cancelled"] as const;
  return (
    <>
      <PageHeader title={r.title} />
      {revenue.isDemo && <p className="mb-6 flex items-center gap-2 text-sm text-muted"><DemoBadge />{r.demoNote}</p>}
      <div className="grid gap-6 xl:grid-cols-3">
        <StatCard label={r.mrr} value={formatMoney(revenue.mrr, locale)} demo={demo} />
        <Card className="xl:col-span-2">
          <h2 className="mb-5 font-semibold text-ink">{r.byPlan}</h2>
          <BarList items={revenue.byPlan.map((p) => ({ label: p.plan, value: p.amount, sub: `× ${p.count}` }))} unit="money" locale={locale} />
        </Card>
        <Card className="xl:col-span-3">
          <h2 className="mb-5 font-semibold text-ink">{r.projectsByStatus}</h2>
          <BarList items={statuses.map((s) => ({ label: t.admin.projects.statuses[s], value: projects.filter((p) => p.status === s).length }))} locale={locale} />
        </Card>
      </div>
    </>
  );
}
