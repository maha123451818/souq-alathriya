import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listApprovals } from "@/lib/data";
import { Badge, Card, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { DecisionForm } from "@/components/portal/forms";
import { approvalTone } from "@/lib/labels";
import { formatDate } from "@/lib/utils";

export default async function ApprovalsPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const a = t.portal.approvals;
  const approvals = await listApprovals(user.organizationId);
  const open = approvals.filter((x) => x.status === "pending" || x.status === "changes_requested");
  const closed = approvals.filter((x) => !open.includes(x));
  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} />
      {approvals.length === 0 ? (
        <EmptyState icon={<Icon name="approve" className="size-7" />} title={a.emptyTitle} body={a.emptyBody} />
      ) : (
        <div className="grid gap-8">
          {open.length > 0 && (
            <ul className="grid gap-4 lg:grid-cols-2">
              {open.map((item) => (
                <li key={item.id}>
                  <Card className="grid gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
                        <p className="mt-1 text-ink-soft">{item.summary}</p>
                      </div>
                      <Badge tone={approvalTone[item.status]}>{a[item.status]}</Badge>
                    </div>
                    {item.comment && <p className="rounded-xl bg-mist p-3 text-sm text-ink-soft">{item.comment}</p>}
                    {user.memberRole === "client_owner" ? <DecisionForm id={item.id} t={a} common={t.common} /> : <p className="text-sm text-muted">{a.ownerOnly}</p>}
                  </Card>
                </li>
              ))}
            </ul>
          )}
          {closed.length > 0 && (
            <ul className="grid gap-2">
              {closed.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-4">
                  <span className="flex-1 font-medium text-ink">{item.title}</span>
                  {item.comment && <span className="text-sm text-muted">{item.comment}</span>}
                  <span className="text-xs text-muted">{item.decided_at ? formatDate(item.decided_at, locale) : ""}</span>
                  <Badge tone={approvalTone[item.status]}>{a[item.status]}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
}
