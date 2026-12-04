import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getAnalytics, getProject, listApprovals, listReports, listTasks } from "@/lib/data";
import { Badge, Card, EmptyState, StatCard } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { Sparkline } from "@/components/visuals/charts";
import { ThreeUIVisual } from "@/components/visuals/threeui";
import { fill, formatDate, formatNumber } from "@/lib/utils";
import { TaskToggle } from "@/components/portal/task-toggle";

export default async function PortalHome() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const o = t.portal.overview;
  const orgId = user.organizationId;
  const [project, tasks, approvals, reports, analytics] = await Promise.all([getProject(orgId), listTasks(orgId), listApprovals(orgId), listReports(orgId), getAnalytics(orgId)]);
  const day = project?.current_day ?? 0;
  const phase = project ? t.program.phases[Math.max(0, project.current_phase - 1)] : null;
  const today = tasks.filter((x) => x.status !== "done" && x.day_number !== null && x.day_number <= day + 1).slice(0, 5);
  const pending = approvals.filter((a) => a.status === "pending");
  const demo = analytics.source === "demo" ? t.common.demo : undefined;
  const sum = (k: "visits" | "leads" | "orders") => analytics.daily.reduce((s, d) => s + d[k], 0);
  const series = (k: "visits" | "leads" | "orders") => analytics.daily.map((d) => d[k]);
  const visits = sum("visits"), orders = sum("orders");
  const hasData = analytics.source !== "none" && analytics.daily.length > 0;

  return (
    <div className="grid gap-6">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-fuchsia-deep via-fuchsia-brand to-[#8b85d6] p-6 text-white sm:p-8">
        <ThreeUIVisual kind="ribbon" className="pointer-events-none absolute inset-y-0 end-0 hidden w-1/2 opacity-60 mix-blend-screen md:block" />
        <div className="relative max-w-xl">
          <p className="text-white/80">{fill(o.welcome, { name: user.name })}</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{project ? fill(o.dayOf, { day }) : t.portal.tasks.emptyBody}</h1>
          {phase && (
            <p className="mt-2 text-white/85">
              {o.phase}: <span className="font-semibold text-white">{phase.name}</span> · {phase.goal}
            </p>
          )}
          {project && (
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/25" role="progressbar" aria-valuenow={day} aria-valuemin={0} aria-valuemax={30}>
              <div className="h-full rounded-full bg-white" style={{ width: `${(day / 30) * 100}%` }} />
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(["visits", "leads", "orders"] as const).map((k) => (
          <StatCard key={k} label={t.portal.analytics[k]} value={hasData ? formatNumber(sum(k), locale) : "—"} demo={demo} hint={hasData ? <Sparkline values={series(k)} /> : t.portal.analytics.last30} />
        ))}
        <StatCard label={t.portal.analytics.conversion} value={hasData && visits ? `${formatNumber((orders / visits) * 100, locale, { maximumFractionDigits: 2 })}%` : "—"} demo={demo} hint={t.portal.analytics.last30} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-ink">{o.todayTasks}</h2>
            <Link href="/portal/tasks" className="text-sm font-medium text-fuchsia-deep hover:underline">{o.viewAll}</Link>
          </div>
          {today.length === 0 ? (
            <p className="text-muted">{o.noTasks}</p>
          ) : (
            <ul className="divide-y divide-line">
              {today.map((task) => (
                <li key={task.id} className="flex items-center gap-3 py-3">
                  {task.owner === "client" ? <TaskToggle id={task.id} done={false} label={t.portal.tasks.markDone} /> : <span className="grid size-6 place-items-center rounded-full bg-mist text-muted"><Icon name="workflow" className="size-3.5" /></span>}
                  <span className="flex-1 text-ink">{task.title}</span>
                  <Badge tone={task.owner === "client" ? "pink" : "neutral"}>{t.program.owner[task.owner]}</Badge>
                  <span className="w-14 text-end text-xs text-muted">{t.portal.tasks.day} {task.day_number}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="grid gap-6">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">{o.pendingApprovals}</h2>
              <Link href="/portal/approvals" className="text-sm font-medium text-fuchsia-deep hover:underline">{o.viewAll}</Link>
            </div>
            {pending.length === 0 ? (
              <p className="text-muted">{o.noApprovals}</p>
            ) : (
              <ul className="grid gap-2">
                {pending.slice(0, 4).map((a) => (
                  <li key={a.id}>
                    <Link href="/portal/approvals" className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-blush">
                      <span className="size-2 rounded-full bg-warn" />
                      <span className="flex-1 font-medium text-ink">{a.title}</span>
                      <Icon name="arrow" className="size-4 text-muted rtl:-scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <h2 className="mb-3 text-lg font-semibold text-ink">{o.latestReport}</h2>
            {reports[0] ? (
              <Link href="/portal/reports" className="block rounded-xl bg-mist p-4 transition hover:bg-petal">
                <p className="font-semibold text-ink">{reports[0].title}</p>
                <p className="mt-1 text-sm text-muted">{reports[0].published_at ? formatDate(reports[0].published_at, locale) : ""}</p>
              </Link>
            ) : (
              <EmptyState title={t.portal.reports.emptyTitle} body={t.portal.reports.emptyBody} />
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
