import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listAds } from "@/lib/data";
import { Badge, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { approvalTone, channelName } from "@/lib/labels";

export default async function ContentPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const c = t.portal.content;
  const ads = await listAds(user.organizationId);
  return (
    <>
      <PageHeader title={c.title} subtitle={c.subtitle} />
      {ads.length === 0 ? (
        <EmptyState icon={<Icon name="studio" className="size-7" />} title={c.emptyTitle} body={c.emptyBody} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {ads.map((ad, i) => (
            <li key={ad.id} className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-(--shadow-card)">
              <div className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${["from-petal to-blush", "from-[#2a1420] to-[#7a2c55]", "from-mist to-[#e7efe9]"][i % 3]}`}>
                <p className={`max-w-[80%] text-center text-xl font-bold ${i % 3 === 1 ? "text-white" : "text-ink"}`}>{ad.hook}</p>
                <div className="absolute inset-x-3 top-3 flex justify-between">
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-ink" dir="ltr">{channelName(ad.channel, locale)} · {ad.format}</span>
                  {ad.is_demo && <DemoBadge />}
                </div>
              </div>
              <div className="grid gap-2 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-fuchsia-deep"><Icon name="sparkle" className="size-3.5" />{c.aiGenerated}</span>
                  <Badge tone={approvalTone[ad.approval_status]}>{t.portal.approvals[ad.approval_status]}</Badge>
                </div>
                <h2 className="font-semibold text-ink">{ad.headline}</h2>
                <p className="text-sm text-ink-soft">{ad.body}</p>
                <p className="text-sm"><span className="text-muted">{c.cta}: </span><span className="font-medium text-ink">{ad.call_to_action}</span></p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
