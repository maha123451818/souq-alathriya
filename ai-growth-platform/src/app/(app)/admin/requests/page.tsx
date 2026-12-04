import { getDictionary } from "@/i18n/server";
import { adminListAuditRequests } from "@/lib/data";
import { Badge, EmptyState, PageHeader, Table, Td } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { formatDate } from "@/lib/utils";

export default async function RequestsPage() {
  const { t, locale } = await getDictionary();
  const r = t.admin.requests;
  const requests = await adminListAuditRequests();
  return (
    <>
      <PageHeader title={r.title} />
      {requests.length === 0 ? (
        <EmptyState icon={<Icon name="inbox" className="size-7" />} title={r.emptyTitle} body={r.emptyBody} />
      ) : (
        <Table head={[r.business, r.contact, r.channels, r.budget, r.received, t.common.status]}>
          {requests.map((q) => (
            <tr key={q.id}>
              <Td className="font-medium text-ink">
                {q.business_name}
                <span className="block text-xs font-normal text-muted">{q.industry}</span>
                {q.store_url && <a href={q.store_url} target="_blank" rel="noopener noreferrer" className="block text-xs font-normal text-fuchsia-deep" dir="ltr">{q.store_url}</a>}
              </Td>
              <Td>{q.contact_name}<span className="block text-xs" dir="ltr">{q.phone}</span></Td>
              <Td dir="ltr" className="text-end text-xs">{q.channels.join(", ")}</Td>
              <Td className="text-xs">{q.monthly_budget_range ?? "—"}</Td>
              <Td className="whitespace-nowrap text-xs">{formatDate(q.created_at, locale, true)}</Td>
              <Td><Badge tone={q.status === "new" ? "pink" : "neutral"}>{q.status}</Badge></Td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
