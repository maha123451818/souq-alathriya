import { getDictionary } from "@/i18n/server";
import { adminListOrganizations, adminListPlans } from "@/lib/data";
import { Badge, DemoBadge, EmptyState, PageHeader, Table, Td } from "@/components/ui";

export default async function OrganizationsPage() {
  const { t } = await getDictionary();
  const o = t.admin.organizations;
  const [orgs, plans] = await Promise.all([adminListOrganizations(), adminListPlans()]);
  return (
    <>
      <PageHeader title={o.title} />
      {orgs.length === 0 ? (
        <EmptyState title={o.emptyTitle} body={o.emptyBody} />
      ) : (
        <Table head={[o.name, t.portal.organization.industry, o.plan, o.phase, o.members, t.common.status]}>
          {orgs.map((org) => (
            <tr key={org.id}>
              <Td className="font-medium text-ink"><span className="flex items-center gap-2">{org.name}{org.is_demo && <DemoBadge />}</span></Td>
              <Td>{org.industry ?? "—"}</Td>
              <Td dir="ltr" className="text-end">{plans.find((p) => p.id === org.plan_id)?.name ?? "—"}</Td>
              <Td>{org.phase ? t.program.phases[org.phase - 1]?.name : "—"}</Td>
              <Td className="tabular-nums">{org.members}</Td>
              <Td>{org.project_status ? <Badge tone={org.project_status === "active" ? "ok" : "neutral"}>{t.admin.projects.statuses[org.project_status]}</Badge> : "—"}</Td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
