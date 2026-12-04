import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listTasks } from "@/lib/data";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { TaskToggle } from "@/components/portal/task-toggle";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";

export default async function TasksPage() {
  const { user } = await requireClient();
  const { t } = await getDictionary();
  const k = t.portal.tasks;
  const tasks = await listTasks(user.organizationId);
  if (tasks.length === 0) return (<><PageHeader title={k.title} subtitle={k.subtitle} /><EmptyState title={k.emptyTitle} body={k.emptyBody} /></>);
  const column = (title: string, items: Task[], mine: boolean) => (
    <Card className="p-0">
      <h2 className="border-b border-line px-6 py-4 text-lg font-semibold text-ink">{title} <span className="text-sm font-normal text-muted">({items.filter((x) => x.status === "done").length}/{items.length})</span></h2>
      <ul className="divide-y divide-line">
        {items.map((task) => (
          <li key={task.id} className="flex items-center gap-3 px-6 py-3.5">
            {mine ? (
              <TaskToggle id={task.id} done={task.status === "done"} label={k.markDone} />
            ) : (
              <span className={cn("grid size-6 place-items-center rounded-full", task.status === "done" ? "bg-ok text-white" : "bg-mist text-muted")}>
                {task.status === "done" ? <Icon name="check" className="size-3.5" /> : <Icon name="workflow" className="size-3.5" />}
              </span>
            )}
            <span className={cn("flex-1", task.status === "done" ? "text-muted line-through" : "text-ink")}>{task.title}</span>
            <span className="text-xs text-muted">{k.day} {task.day_number}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
  return (
    <>
      <PageHeader title={k.title} subtitle={k.subtitle} />
      <div className="grid gap-6 xl:grid-cols-2">
        {column(k.mine, tasks.filter((x) => x.owner === "client"), true)}
        {column(k.agency, tasks.filter((x) => x.owner === "agency"), false)}
      </div>
    </>
  );
}
