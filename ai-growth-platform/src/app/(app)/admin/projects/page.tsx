import { getDictionary } from "@/i18n/server";
import { adminListProjects } from "@/lib/data";
import { Badge, DemoBadge, EmptyState, PageHeader, Progress, Table, Td } from "@/components/ui";

export default async function ProjectsPage() {
  const { t } = await getDictionary();
  const p = t.admin.projects;
  const projects = await adminListProjects();
  return (
    <>
      <PageHeader title={p.title} />
      {projects.length === 0 ? (
        <EmptyState title={t.common.emptyTitle} />
      ) : (
        <Table head={[p.project, p.org, t.admin.organizations.phase, p.day, p.progress, t.common.status]}>
          {projects.map((pr) => (
            <tr key={pr.id}>
              <Td className="font-medium text-ink"><span className="flex items-center gap-2">{pr.name}{pr.is_demo && <DemoBadge />}</span></Td>
              <Td>{pr.organization_name}</Td>
              <Td>{t.program.phases[pr.current_phase - 1]?.name ?? "—"}</Td>
              <Td className="tabular-nums">{pr.current_day}/30</Td>
              <Td className="w-40"><Progress value={(pr.current_day / 30) * 100} label={pr.name} /></Td>
              <Td><Badge tone={pr.status === "active" ? "ok" : pr.status === "paused" ? "warn" : "neutral"}>{p.statuses[pr.status]}</Badge></Td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
