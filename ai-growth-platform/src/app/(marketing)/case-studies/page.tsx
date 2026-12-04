import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Badge, ButtonLink, Card, EmptyState } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { Band, PageHero } from "@/components/marketing/blocks";
import { listPublishedCaseStudies } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.cases.eyebrow} | ${t.common.brand}` };
}

export default async function CasesPage() {
  const { t } = await getDictionary();
  const c = t.cases;
  const cases = await listPublishedCaseStudies().catch(() => []);
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <Band className="pt-0 sm:pt-0">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {cases.length === 0 ? (
            <EmptyState
              icon={<Icon name="report" className="size-7" />}
              title={c.emptyTitle}
              body={c.emptyBody}
              action={<ButtonLink href="/audit">{c.cta}</ButtonLink>}
            />
          ) : (
            <ul className="grid gap-5">
              {cases.map((cs) => (
                <li key={cs.id}>
                  <Card>
                    <Badge tone="ok">{t.common.verified}</Badge>
                    <h2 className="mt-3 text-2xl font-bold text-ink">{cs.title}</h2>
                    <p className="mt-2 text-ink-soft">{cs.summary}</p>
                    <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                      {cs.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="text-sm text-muted">{m.label}</dt>
                          <dd className="text-2xl font-bold text-fuchsia-deep">{m.value}</dd>
                          <dd className="text-xs text-muted">{m.source}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>
                </li>
              ))}
            </ul>
          )}
          <Card className="h-fit bg-mist">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <Icon name="shield" className="size-5 text-fuchsia-brand" />
              {c.policyTitle}
            </h2>
            <ul className="mt-4 grid gap-3">
              {c.policy.map((p) => (
                <li key={p} className="flex gap-3 text-ink-soft">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-fuchsia-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Band>
    </>
  );
}
