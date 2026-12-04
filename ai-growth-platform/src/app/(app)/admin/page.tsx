import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { adminListAuditRequests, adminListOrganizations, adminListProjects, adminListRuns } from "@/lib/data";
import { Badge, Card, DemoBadge, PageHeader, StatCard, Table, Td } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { getSkill } from "@/skills";
import { formatDate } from "@/lib/utils";
import { runTone } from "@/lib/labels";


const daysAgo = (days: number) => Date.now() - days * 86_400_000;

export default async function AdminHome() {
  const { t, locale } = await getDictionary();
  const o = t.admin.overview;
  const [orgs, projects, runs, requests] = await Promise.all([adminListOrganizations(), adminListProjects(), adminListRuns(), adminListAuditRequests()]);
  const weekAgo = daysAgo(7);
  const demo = orgs.some((x) => x.is_demo) ? t.common.demo : undefined;
  return (
    <>
      <PageHeader title={o.title} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label={o.activeOrgs} value={orgs.length} demo={demo} icon={<Icon name="building" className="size-5" />} />
        <StatCard label={o.activeProjects} value={projects.filter((p) => p.status === "active").length} demo={demo} icon={<Icon name="calendar" className="size-5" />} />
        <StatCard label={o.pendingReviews} value={runs.filter((r) => r.review_status === "pending").length} icon={<Icon name="review" className="size-5" />} />
        <StatCard label={o.failedRuns} value={runs.filter((r) => r.status === "failed" && new Date(r.created_at).getTime() > weekAgo).length} icon={<Icon name="system" className="size-5" />} />
        <StatCard label={o.newRequests} value={requests.filter((r) => r.status === "new").length} icon={<Icon name="inbox" className="size-5" />} />
      </div>
      <Card className="mt-6 p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-lg font-semibold text-ink">{o.recentRuns}</h2>
          <Link href="/admin/reviews" className="text-sm font-medium text-fuchsia-deep hover:underline">{t.portal.overview.viewAll}</Link>
        </div>
        <Table head={[t.admin.reviews.skill, t.admin.organizations.name, t.common.status, t.common.date]}>
          {runs.slice(0, 8).map((r) => (
            <tr key={r.id}>
              <Td className="font-medium text-ink">{getSkill(r.skill_id)?.nameAr ?? r.skill_id}</Td>
              <Td><span className="flex items-center gap-2">{r.organization_name}{r.is_demo && <DemoBadge />}</span></Td>
              <Td><Badge tone={runTone[r.status]}>{r.status}{r.error_code ? ` · ${r.error_code}` : ""}</Badge></Td>
              <Td className="whitespace-nowrap">{formatDate(r.created_at, locale, true)}</Td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
