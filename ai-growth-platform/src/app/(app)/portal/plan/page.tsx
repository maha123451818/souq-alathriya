import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { getProject, listTasks } from "@/lib/data";
import { Badge, Card, EmptyState, PageHeader, Progress } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export default async function PlanPage() {
  const { user } = await requireClient();
  const { t } = await getDictionary();
  const p = t.portal.plan;
  const [project, tasks] = await Promise.all([getProject(user.organizationId), listTasks(user.organizationId)]);
  if (!project) return (<><PageHeader title={p.title} subtitle={p.subtitle} /><EmptyState title={t.portal.tasks.emptyTitle} body={t.portal.tasks.emptyBody} /></>);
  return (
    <>
      <PageHeader title={p.title} subtitle={p.subtitle} />
      <ol className="grid gap-4">
        {t.program.phases.map((ph, i) => {
          const n = i + 1;
          const state = n < project.current_phase ? "done" : n === project.current_phase ? "current" : "upcoming";
          const phaseTasks = tasks.filter((x) => x.phase === n);
          const done = phaseTasks.filter((x) => x.status === "done").length;
          return (
            <li key={ph.name}>
              <Card className={cn("grid gap-4 md:grid-cols-[14rem_1fr]", state === "current" && "border-fuchsia-brand ring-4 ring-fuchsia-brand/10")}>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={cn("grid size-9 place-items-center rounded-full font-bold", state === "done" ? "bg-ok text-white" : state === "current" ? "bg-fuchsia-brand text-white" : "bg-mist text-muted")}>
                      {state === "done" ? <Icon name="check" className="size-4" /> : n}
                    </span>
                    <Badge tone={state === "done" ? "ok" : state === "current" ? "pink" : "neutral"}>{p[state]}</Badge>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-ink">{ph.name}</h2>
                  <p className="text-sm text-muted">{t.program.days} {ph.days}</p>
                </div>
                <div>
                  <p className="text-ink-soft">{ph.goal}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {ph.outputs.map((o) => <li key={o} className="rounded-full bg-mist px-3 py-1 text-sm text-ink-soft">{o}</li>)}
                  </ul>
                  {phaseTasks.length > 0 && (
                    <div className="mt-4 flex items-center gap-3">
                      <Progress value={(done / phaseTasks.length) * 100} label={ph.name} />
                      <span className="shrink-0 text-sm tabular-nums text-muted">{done}/{phaseTasks.length}</span>
                    </div>
                  )}
                </div>
              </Card>
            </li>
          );
        })}
      </ol>
    </>
  );
}
