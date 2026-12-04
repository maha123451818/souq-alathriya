import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getStrategy } from "@/lib/data";
import { Card, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { BarList } from "@/components/visuals/charts";
import { channelName } from "@/lib/labels";

export default async function StrategyPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const s = t.portal.strategy;
  const strategy = await getStrategy(user.organizationId);
  if (!strategy) return (<><PageHeader title={s.title} subtitle={s.subtitle} /><EmptyState title={t.common.emptyTitle} /></>);
  return (
    <>
      <PageHeader title={s.title} subtitle={s.subtitle} actions={strategy.is_demo ? <DemoBadge /> : undefined} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-ink">{s.segments}</h2>
          <ul className="grid gap-3">
            {strategy.segments.map((x, i) => (
              <li key={x.name} className="flex gap-3 rounded-2xl bg-mist p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fuchsia-brand text-sm font-bold text-white">{i + 1}</span>
                <div><p className="font-semibold text-ink">{x.name}</p><p className="text-sm text-ink-soft">{x.description}</p></div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-ink">{s.channels}</h2>
          <BarList items={strategy.channels.map((c) => ({ label: channelName(c.channel, locale), value: c.budget_share, sub: c.role }))} unit="percent" locale={locale} />
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-ink">{s.offers}</h2>
          <ul className="grid gap-3">
            {strategy.offers.map((o) => (
              <li key={o.name} className="rounded-2xl border border-line p-4"><p className="font-semibold text-fuchsia-deep">{o.name}</p><p className="text-sm text-ink-soft">{o.description}</p></li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-ink">{s.messages}</h2>
          <ul className="grid gap-3">
            {strategy.messages.map((m) => (
              <li key={m} className="rounded-2xl bg-petal/60 p-4 text-lg font-medium text-ink">«{m}»</li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
