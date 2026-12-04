import { getDictionary } from "@/i18n/server";
import { adminListPlans } from "@/lib/data";
import { Badge, Card, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/utils";

export default async function PlansPage() {
  const { t, locale } = await getDictionary();
  const p = t.admin.plans;
  const plans = await adminListPlans();
  return (
    <>
      <PageHeader title={p.title} />
      <ul className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <li key={plan.id}>
            <Card className="grid h-full gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-ink" dir="ltr">{plan.name}</h2>
                <Badge tone={plan.is_active ? "ok" : "neutral"}>{plan.is_active ? p.active : t.admin.workflows.inactive}</Badge>
              </div>
              <p className="text-3xl font-bold text-fuchsia-deep">{plan.monthly_price_sar !== null ? formatMoney(plan.monthly_price_sar, locale) : t.pricing.custom}</p>
              <ul className="grid gap-1.5">{plan.features.map((f) => <li key={f} className="flex gap-2 text-sm text-ink-soft"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-fuchsia-brand" />{f}</li>)}</ul>
              <p className="mt-auto border-t border-line pt-3 text-sm text-muted">{p.subscribers}: <span className="font-semibold text-ink">{plan.subscribers}</span></p>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
