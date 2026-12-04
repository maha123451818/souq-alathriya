import { getDictionary } from "@/i18n/server";
import { adminListRuns } from "@/lib/data";
import { reviewRun } from "@/lib/admin/actions";
import { Badge, Button, Card, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { getSkill } from "@/skills";
import { formatDate } from "@/lib/utils";
import { runTone } from "@/lib/labels";

export default async function ReviewsPage() {
  const { t, locale } = await getDictionary();
  const r = t.admin.reviews;
  const runs = await adminListRuns();
  const pending = runs.filter((x) => x.review_status === "pending");
  const others = runs.filter((x) => x.review_status !== "pending");
  const json = (v: unknown) => JSON.stringify(v, null, 2);
  return (
    <>
      <PageHeader title={r.title} subtitle={r.subtitle} />
      {pending.length === 0 ? (
        <EmptyState icon={<Icon name="review" className="size-7" />} title={r.emptyTitle} />
      ) : (
        <ul className="grid gap-4">
          {pending.map((run) => {
            const skill = getSkill(run.skill_id);
            return (
              <li key={run.id}>
                <Card className="grid gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-semibold text-ink">{skill?.nameAr ?? run.skill_id}</h2>
                    <span className="text-sm text-muted" dir="ltr">{run.skill_id}</span>
                    <span className="text-sm text-muted">· {run.organization_name}</span>
                    {run.is_demo && <DemoBadge />}
                    <span className="ms-auto text-xs text-muted">{formatDate(run.created_at, locale, true)}</span>
                  </div>
                  <div className="grid gap-4 lg:grid-cols-2">
                    <details className="rounded-2xl bg-mist p-4">
                      <summary className="cursor-pointer text-sm font-semibold text-ink">{r.input}</summary>
                      <pre dir="ltr" className="mt-3 max-h-72 overflow-auto text-xs text-ink-soft">{json(run.input)}</pre>
                    </details>
                    <details open className="rounded-2xl bg-petal/50 p-4">
                      <summary className="cursor-pointer text-sm font-semibold text-ink">{r.output}</summary>
                      <pre dir="ltr" className="mt-3 max-h-72 overflow-auto text-xs text-ink-soft">{json(run.output)}</pre>
                    </details>
                  </div>
                  {skill && (
                    <ul className="flex flex-wrap gap-2 text-sm">
                      {skill.quality.map((q) => <li key={q} className="rounded-full border border-line px-3 py-1 text-ink-soft">{q}</li>)}
                    </ul>
                  )}
                  <form action={reviewRun} className="flex gap-2">
                    <input type="hidden" name="id" value={run.id} />
                    <Button name="review" value="accepted" size="sm"><Icon name="check" className="size-4" />{r.accept}</Button>
                    <Button name="review" value="rejected" size="sm" variant="danger">{r.reject}</Button>
                  </form>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
      {others.length > 0 && (
        <ul className="mt-8 grid gap-2">
          {others.map((run) => (
            <li key={run.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-4 text-sm">
              <span className="font-medium text-ink">{getSkill(run.skill_id)?.nameAr ?? run.skill_id}</span>
              <span className="text-muted">{run.organization_name}</span>
              <Badge tone={runTone[run.status]}>{run.status}{run.error_code ? ` · ${run.error_code}` : ""}</Badge>
              {run.review_status && <Badge tone={run.review_status === "accepted" ? "ok" : "err"}>{run.review_status === "accepted" ? r.accept : r.reject}</Badge>}
              <span className="ms-auto text-xs text-muted">{formatDate(run.created_at, locale, true)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
