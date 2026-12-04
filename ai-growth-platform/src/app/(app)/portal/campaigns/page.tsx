import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getIntegrations, listCampaigns } from "@/lib/data";
import { Badge, DemoBadge, EmptyState, FormMessageInline, PageHeader, Table, Td } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { channelName } from "@/lib/labels";
import { formatDate, formatMoney } from "@/lib/utils";

const tone = { draft: "neutral", awaiting_approval: "warn", scheduled: "info", live: "ok", paused: "neutral", ended: "neutral" } as const;

export default async function CampaignsPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const c = t.portal.campaigns;
  const [campaigns, integrations] = await Promise.all([listCampaigns(user.organizationId), getIntegrations(user.organizationId)]);
  const adsLinked = integrations.some((i) => ["meta_ads", "tiktok_ads", "google_ads"].includes(i.provider) && i.status === "verified");
  return (
    <>
      <PageHeader title={c.title} subtitle={c.subtitle} />
      {!adsLinked && <FormMessageInline>{c.notLinked}</FormMessageInline>}
      {campaigns.length === 0 ? (
        <EmptyState icon={<Icon name="megaphone" className="size-7" />} title={c.emptyTitle} body={c.emptyBody} />
      ) : (
        <Table head={[t.portal.nav.campaigns, c.channel, c.budget, c.period, t.common.status]}>
          {campaigns.map((cp) => (
            <tr key={cp.id}>
              <Td className="font-medium text-ink">
                <span className="flex items-center gap-2">{cp.name}{cp.is_demo && <DemoBadge />}</span>
                <span className="block text-xs font-normal text-muted">{cp.objective}</span>
              </Td>
              <Td dir="ltr" className="text-end">{channelName(cp.channel, locale)}</Td>
              <Td className="tabular-nums">{cp.budget_sar !== null ? formatMoney(cp.budget_sar, locale) : "—"}</Td>
              <Td className="whitespace-nowrap">{cp.starts_at ? formatDate(cp.starts_at, locale) : "—"} – {cp.ends_at ? formatDate(cp.ends_at, locale) : "—"}</Td>
              <Td><Badge tone={tone[cp.status]}>{c.statuses[cp.status]}</Badge></Td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
