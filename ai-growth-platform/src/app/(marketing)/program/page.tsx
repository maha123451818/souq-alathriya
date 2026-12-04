import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Badge, Card, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Band, CtaBand, PageHero } from "@/components/marketing/blocks";
import { ThreeUIVisual } from "@/components/visuals/threeui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.program.eyebrow} | ${t.common.brand}` };
}

export default async function ProgramPage() {
  const { t } = await getDictionary();
  const p = t.program;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
      <Band>
        <ol className="relative grid gap-6">
          <span aria-hidden className="absolute inset-y-6 start-[1.6rem] hidden w-px bg-gradient-to-b from-fuchsia-brand via-blush to-transparent sm:block" />
          {p.phases.map((ph, i) => (
            <Reveal as="li" key={ph.name} delay={i * 70} className="relative grid gap-4 sm:grid-cols-[3.25rem_1fr] sm:gap-6">
              <span className="relative z-10 hidden size-13 place-items-center rounded-full bg-fuchsia-brand text-lg font-bold text-white shadow-[0_0_0_6px_#fff] sm:grid">{i + 1}</span>
              <Card className="grid gap-5 p-6 sm:p-8 md:grid-cols-[1fr_1.1fr] md:items-center">
                <div>
                  <span className="text-sm font-semibold text-fuchsia-brand">{p.days} {ph.days}</span>
                  <h2 className="mt-1 text-2xl font-bold text-ink">{ph.name}</h2>
                  <p className="mt-2 text-lg text-ink-soft">{ph.goal}</p>
                </div>
                <div>
                  <p className="mb-2.5 text-sm font-semibold text-muted">{p.outputs}</p>
                  <ul className="grid gap-2">
                    {ph.outputs.map((o) => (
                      <li key={o} className="flex items-center gap-2.5 text-ink">
                        <Icon name="check" className="size-4 text-fuchsia-brand" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Band>
      <Band tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <SectionHeading align="start" eyebrow={p.eyebrow} title={p.scheduleTitle} subtitle={p.scheduleNote} />
            <Card className="overflow-hidden p-0">
              <table className="w-full text-start">
                <tbody>
                  {p.schedule.map((row) => (
                    <tr key={row.day} className="border-b border-line last:border-0">
                      <th scope="row" className="w-24 whitespace-nowrap px-5 py-3.5 text-start text-sm font-semibold text-fuchsia-deep">
                        {t.portal.tasks.day} {row.day}
                      </th>
                      <td className="px-2 py-3.5 text-ink">{row.task}</td>
                      <td className="px-5 py-3.5 text-end">
                        <Badge tone={row.owner === "client" ? "pink" : "neutral"}>{p.owner[row.owner as "agency" | "client"]}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
          <ThreeUIVisual kind="ribbon" className="hidden min-h-96 rounded-[2rem] lg:sticky lg:top-28 lg:block lg:h-[32rem]" />
        </div>
      </Band>
      <CtaBand title={t.home.cta.title} body={t.home.cta.body} button={t.home.cta.button} />
    </>
  );
}
