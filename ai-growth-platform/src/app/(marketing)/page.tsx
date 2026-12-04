import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { ButtonLink, Card, Eyebrow, SectionHeading } from "@/components/ui";
import { Icon, type IconName } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Band, CtaBand } from "@/components/marketing/blocks";
import { FlowerField } from "@/components/visuals/flower-field";
import { ThreeUIVisual } from "@/components/visuals/threeui";
import { AreaChart } from "@/components/visuals/charts";

const serviceIcons: Record<string, IconName> = {
  market: "market", offers: "offers", studio: "studio", acquisition: "acquisition", cro: "cro", followup: "followup", retention: "retention", analytics: "analytics",
};
const stepIcons: IconName[] = ["understand", "offer", "attract", "follow"];
const channels = ["Instagram", "TikTok", "WhatsApp", "Snapchat", "Meta Ads", "Google Ads"];

// Illustrative series for the KPI chart (not client data; labelled on the page).
const sample = Array.from({ length: 30 }, (_, i) => Math.round(120 + i * 6 + Math.sin(i / 2.2) * 22));
const sample2 = sample.map((v, i) => Math.round(v * 0.32 + Math.cos(i / 3) * 6));

export default async function HomePage() {
  const { t, locale } = await getDictionary();
  const h = t.home;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-mist via-white to-white">
        <FlowerField className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-24">
          <div>
            <Eyebrow>{h.eyebrow}</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.15] tracking-tight text-ink sm:text-6xl">
              {h.title} <span className="text-gradient">{h.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">{h.subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/audit" size="lg">
                {h.ctaPrimary}
                <Icon name="arrow" className="size-5 rtl:-scale-x-100" />
              </ButtonLink>
              <ButtonLink href="/program" variant="secondary" size="lg">
                {h.ctaSecondary}
              </ButtonLink>
            </div>
            <div className="mt-10">
              <p className="mb-3 text-sm text-muted">{h.channels}</p>
              <ul className="flex flex-wrap gap-2" dir="ltr">
                {channels.map((c) => (
                  <li key={c} className="rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-sm font-medium text-ink-soft">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative">
            <ThreeUIVisual kind="liquid" className="aspect-square w-full rounded-[2.5rem] shadow-(--shadow-soft)" />
            <div className="glass absolute -bottom-6 start-4 w-[min(19rem,85%)] rounded-3xl p-5 sm:start-[-1.5rem]">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-ink">{h.heroCard.title}</p>
                <span className="flex items-center gap-1.5 text-xs text-ok">
                  <span className="size-2 animate-pulse rounded-full bg-ok" />
                  {h.heroCard.day} 14/30
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-petal">
                <div className="h-full w-[46%] rounded-full bg-gradient-to-l from-fuchsia-brand to-[#f29cc4]" />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted">{h.heroCard.phase}</dt>
                  <dd className="font-medium text-ink">{h.heroCard.phaseValue}</dd>
                </div>
                <div>
                  <dt className="text-muted">{h.heroCard.awaiting}</dt>
                  <dd className="font-medium text-fuchsia-deep">{h.heroCard.awaitingValue}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Mechanism */}
      <Band id="how">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading align="start" eyebrow={h.mechanism.eyebrow} title={h.mechanism.title} subtitle={h.mechanism.subtitle} />
            <ol className="grid gap-4 sm:grid-cols-2">
              {h.mechanism.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90}>
                  <Card className="h-full">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-2xl bg-petal text-fuchsia-brand">
                        <Icon name={stepIcons[i]} />
                      </span>
                      <span className="text-sm font-semibold text-muted">0{i + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-muted">{s.body}</p>
                  </Card>
                </Reveal>
              ))}
            </ol>
          </div>
          <ThreeUIVisual kind="orbital" className="aspect-[4/3.6] w-full rounded-[2.5rem] shadow-(--shadow-soft)" />
        </div>
      </Band>

      {/* Services */}
      <Band tone="mist">
        <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 4) * 70}>
              <Link href={`/services#${s.id}`} className="group block h-full rounded-(--radius-card) border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-blush hover:shadow-(--shadow-soft)">
                <span className="grid size-12 place-items-center rounded-2xl bg-petal text-fuchsia-brand transition group-hover:bg-fuchsia-brand group-hover:text-white">
                  <Icon name={serviceIcons[s.id]} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-muted">{s.body}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href="/services" variant="secondary">
            {h.services.more}
          </ButtonLink>
        </div>
      </Band>

      {/* KPIs */}
      <Band>
        <SectionHeading eyebrow={h.kpis.eyebrow} title={h.kpis.title} subtitle={h.kpis.subtitle} />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <ThreeUIVisual kind="arc" className="min-h-80 rounded-[2rem]" />
          <Card className="p-6 sm:p-8">
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {h.kpis.items.map((k) => (
                <div key={k.label}>
                  <p className="font-semibold text-ink">{k.label}</p>
                  <p className="text-sm text-muted">{k.desc}</p>
                </div>
              ))}
            </div>
            <p className="mb-3 text-sm font-medium text-ink-soft">{h.kpis.chartTitle}</p>
            <AreaChart
              locale={locale}
              label={h.kpis.chartTitle}
              series={[
                { name: h.kpis.items[0].label, values: sample, color: "#d1166f" },
                { name: h.kpis.items[1].label, values: sample2, color: "#6f9a7e" },
              ]}
              xLabels={[locale === "ar" ? "اليوم 1" : "Day 1", locale === "ar" ? "اليوم 30" : "Day 30"]}
            />
            <p className="mt-3 text-xs text-muted">{h.kpis.chartNote}</p>
          </Card>
        </div>
      </Band>

      {/* Leads */}
      <Band tone="mist">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <ThreeUIVisual kind="bell" className="order-last aspect-[4/3.4] w-full rounded-[2.5rem] lg:order-first" />
          <div>
            <SectionHeading align="start" eyebrow={h.leads.eyebrow} title={h.leads.title} subtitle={h.leads.body} />
            <ul className="grid gap-3">
              {h.leads.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-ink">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-fuchsia-brand text-white">
                    <Icon name="check" className="size-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      {/* Program teaser */}
      <Band>
        <SectionHeading eyebrow={t.program.eyebrow} title={t.program.title} subtitle={t.program.subtitle} />
        <ol className="grid gap-4 md:grid-cols-5">
          {t.program.phases.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 80}>
              <div className="relative h-full rounded-(--radius-card) border border-line bg-white p-5">
                <span className="text-sm font-medium text-fuchsia-brand">
                  {t.program.days} {p.days}
                </span>
                <h3 className="mt-2 font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.goal}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <ButtonLink href="/program" variant="secondary">
            {h.ctaSecondary}
          </ButtonLink>
        </div>
      </Band>

      <CtaBand title={h.cta.title} body={h.cta.body} button={h.cta.button} />
    </>
  );
}
