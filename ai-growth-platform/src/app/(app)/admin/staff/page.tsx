import { getDictionary } from "@/i18n/server";
import { adminListStaff } from "@/lib/data";
import { Badge, DemoBadge, PageHeader, Table, Td } from "@/components/ui";

export default async function StaffPage() {
  const { t } = await getDictionary();
  const s = t.admin.staff;
  const staff = await adminListStaff();
  return (
    <>
      <PageHeader title={s.title} />
      <Table head={[s.name, s.email, s.role, s.orgs]}>
        {staff.map((m) => (
          <tr key={m.id}>
            <Td className="font-medium text-ink"><span className="flex items-center gap-2">{m.name}{m.is_demo && <DemoBadge />}</span></Td>
            <Td dir="ltr" className="text-end">{m.email || "—"}</Td>
            <Td><Badge tone={m.role === "admin" ? "pink" : "neutral"}>{s.roles[m.role]}</Badge></Td>
            <Td>{m.organizations.length ? m.organizations.join("، ") : "—"}</Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
