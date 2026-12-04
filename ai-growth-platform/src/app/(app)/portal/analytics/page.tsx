import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getAnalytics } from "@/lib/data";
import { Card, DemoBadge, EmptyState, PageHeader, StatCard } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { AreaChart, BarList, Funnel } from "@/components/visuals/charts";
import { channelName } from "@/lib/labels";
import { formatMoney, formatNumber } from "@/lib/utils";

export default async function AnalyticsPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const a = t.portal.analytics;
  const data = await getAnalytics(user.organizationId);
  if (data.source === "none" || data.daily.length === 0)
    return (<><PageHeader title={a.title} subtitle={a.subtitle} /><EmptyState icon={<Icon name="chart" className="size-7" />} title={t.common.emptyTitle} body={a.noData} /></>);

  const demo = data.source === "demo" ? t.common.demo : undefined;
  const total = (k: "visits" | "leads" | "orders" | "revenue") => data.daily.reduce((s, d) => s + d[k], 0);
  const n = (v: number) => formatNumber(v, locale);
  const visits = total("visits"), leads = total("leads"), orders = total("orders"), revenue = total("revenue");
  const sourceLabel = { demo: "Demo", ga4: "Google Analytics 4", store: t.portal.nav.organization, ads_api: "Ads API", manual: "Manual", none: "—" }[data.source];

  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} actions={<span className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-soft">{a.source}: <strong className="font-semibold">{sourceLabel}</strong>{demo && <DemoBadge />}</span>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label={a.visits} value={n(visits)} demo={demo} hint={a.last30} />
        <StatCard label={a.leads} value={n(leads)} demo={demo} hint={a.last30} />
        <StatCard label={a.orders} value={n(orders)} demo={demo} hint={a.last30} />
        <StatCard label={a.conversion} value={`${formatNumber(visits ? (orders / visits) * 100 : 0, locale, { maximumFractionDigits: 2 })}%`} demo={demo} hint={a.last30} />
        <StatCard label={a.revenue} value={formatMoney(revenue, locale)} demo={demo} hint={a.last30} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center gap-4 text-sm">
            <h2 className="me-auto text-lg font-semibold text-ink">{a.last30}</h2>
            <span className="flex items-center gap-1.5 text-muted"><span className="size-2.5 rounded-full bg-fuchsia-brand" />{a.visits}</span>
            <span className="flex items-center gap-1.5 text-muted"><span className="size-2.5 rounded-full bg-leaf" />{a.leads}</span>
          </div>
          <AreaChart
            label={`${a.visits} / ${a.leads}`}
            height={260}
            locale={locale}
            series={[
              { name: a.visits, values: data.daily.map((d) => d.visits), color: "#2e2a78" },
              { name: a.leads, values: data.daily.map((d) => d.leads), color: "#e3a23b" },
            ]}
            xLabels={[data.daily[0].date, data.daily[data.daily.length - 1].date]}
          />
        </Card>
        <Card>
          <h2 className="mb-5 text-lg font-semibold text-ink">{a.funnel}</h2>
          <Funnel steps={[{ label: a.visits, value: visits }, { label: a.leads, value: leads }, { label: a.orders, value: orders }]} locale={locale} />
        </Card>
      </div>
      <Card className="mt-6">
        <h2 className="mb-5 text-lg font-semibold text-ink">{a.byChannel}</h2>
        <BarList items={data.byChannel.map((c) => ({ label: channelName(c.channel, locale), value: c.visits, sub: `${n(c.orders)} ${a.orders}` }))} locale={locale} />
      </Card>
    </>
  );
}
