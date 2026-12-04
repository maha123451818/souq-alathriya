import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getIntegrations, getOrganization } from "@/lib/data";
import { Badge, Card, EmptyState, PageHeader } from "@/components/ui";
import { OrganizationForm } from "@/components/portal/forms";

const tone = { not_configured: "neutral", configured_untested: "warn", verified: "ok", error: "err" } as const;

export default async function OrganizationPage() {
  const { user } = await requireClient();
  const { t } = await getDictionary();
  const o = t.portal.organization;
  const [org, integrations] = await Promise.all([getOrganization(user.organizationId), getIntegrations(user.organizationId)]);
  if (!org) return <EmptyState title={t.common.emptyTitle} />;
  const label = { not_configured: t.common.notConfigured, configured_untested: t.common.configuredUntested, verified: t.common.verified, error: t.common.errorTitle };
  return (
    <>
      <PageHeader title={o.title} subtitle={o.subtitle} />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card className="p-6 sm:p-8">
          <OrganizationForm org={org} t={o} common={t.common} />
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-ink">{o.integrations}</h2>
          <p className="mt-1 text-sm text-muted">{o.integrationsNote}</p>
          <ul className="mt-5 divide-y divide-line">
            {integrations.map((i) => (
              <li key={i.provider} className="flex items-center justify-between py-3">
                <span className="font-medium text-ink" dir="ltr">{i.provider}</span>
                <Badge tone={tone[i.status]}>{label[i.status]}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
