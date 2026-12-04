import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listActivity } from "@/lib/data";
import { EmptyState, PageHeader } from "@/components/ui";
import { Icon, type IconName } from "@/components/ui/icons";
import { formatDate } from "@/lib/utils";

const iconFor = (action: string): IconName =>
  action.startsWith("approval") ? "approve" : action.startsWith("product") ? "box" : action.startsWith("file") ? "upload" : action.startsWith("task") ? "list" : action.startsWith("organization") ? "building" : "history";

export default async function ActivityPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const a = t.portal.activity;
  const items = await listActivity(user.organizationId);
  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} />
      {items.length === 0 ? (
        <EmptyState icon={<Icon name="history" className="size-7" />} title={a.emptyTitle} />
      ) : (
        <ol className="relative grid gap-1 ps-2">
          <span aria-hidden className="absolute inset-y-3 start-[1.65rem] w-px bg-line" />
          {items.map((e) => (
            <li key={e.id} className="relative flex gap-4 rounded-2xl p-3 hover:bg-white">
              <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-fuchsia-brand"><Icon name={iconFor(e.action)} className="size-4" /></span>
              <div className="flex-1">
                <p className="text-ink"><span className="font-semibold">{e.actor}</span> · {e.detail}</p>
                <p className="text-xs text-muted"><time dateTime={e.created_at}>{formatDate(e.created_at, locale, true)}</time> · <span dir="ltr">{e.action}</span></p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
