import { getDictionary } from "@/i18n/server";
import { ButtonLink } from "@/components/ui";
import { CtaBand } from "@/components/marketing/blocks";
import { Poster } from "@/components/marketing/poster";
import { CardStack } from "@/components/skiper/card-stack";
import { StickyCards } from "@/components/skiper/sticky-cards";
import { HoverExpand } from "@/components/skiper/hover-expand";
import { AreaChart } from "@/components/visuals/charts";
import { ThreeUIVisual } from "@/components/visuals/threeui";

const channels = ["Instagram", "TikTok", "WhatsApp", "Snapchat", "Meta Ads", "Google Ads"];

// Colour stories for the program cards and the service panels.
const phaseLooks = [
  { bg: "#0369a1", fg: "#ffffff", sub: "#7dd3fc" },
  { bg: "#0f172a", fg: "#ffffff", sub: "#7dd3fc" },
  { bg: "#7dd3fc", fg: "#0f172a", sub: "#0369a1" },
  { bg: "#334155", fg: "#ffffff", sub: "#bae6fd" },
  { bg: "#ffffff", fg: "#0f172a", sub: "#0369a1" },
];
const serviceLooks = [
  ["#0369a1", "#ffffff"],
  ["#7dd3fc", "#0f172a"],
  ["#0f172a", "#ffffff"],
  ["#334155", "#ffffff"],
  ["#f1f5f9", "#0f172a"],
  ["#0f172a", "#7dd3fc"],
  ["#ffffff", "#0f172a"],
  ["#e0f2fe", "#0f172a"],
];

// Illustrative series for the dashboard example (not client data; labelled on the page).
const sample = Array.from({ length: 30 }, (_, i) => Math.round(120 + i * 6 + Math.sin(i / 2.2) * 22));
const sample2 = sample.map((v, i) => Math.round(v * 0.32 + Math.cos(i / 3) * 6));

export default async function HomePage() {
  const { t, locale } = await getDictionary();
  const h = t.home;
  const nf = new Intl.NumberFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-US");

  return (
    <>
      {/* Hero: the headline and a stack of real-looking ads you can swipe. */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <ThreeUIVisual kind="stream" className="!absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-night via-night/85 to-night/40" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:pb-28 lg:pt-20">
          <div>
            <h1 className="text-[2.9rem] font-extrabold leading-[1.15] text-white sm:text-[5rem] sm:leading-[1.1]">
              {h.title} {h.titleAccent}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-[1.9] text-white/75 sm:text-xl">{h.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/audit" size="lg" variant="gold">
                {h.ctaPrimary}
              </ButtonLink>
              <ButtonLink href="/program" size="lg" variant="ghost" className="border-2 border-white/60 text-white hover:bg-white/10 hover:text-white">
                {h.ctaSecondary}
              </ButtonLink>
            </div>
            <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-[15px] font-medium text-white/70" dir="ltr" aria-label={h.channels}>
              {channels.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center">
            <CardStack dark labels={h.posters.controls} label={h.posters.label}
              slides={h.posters.items.map((p, i) => (
                <Poster key={p.title} item={p} i={i} brand={t.common.brand} />
              ))}
            />
            <p className="mt-8 text-sm text-white/60">{h.posters.hint}</p>
          </div>
        </div>
      </section>

      {/* Proof (ui-ux-pro-max "Trust & Authority"): no client logos yet, so the proof is what we commit to. */}
      <section className="bg-night px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl text-3xl font-extrabold sm:text-[2.8rem]">{h.rules.title}</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {h.rules.items.map((r) => (
              <li key={r.title} className="border-t-2 border-saffron pt-6">
                <h3 className="text-2xl font-bold">{r.title}</h3>
                <p className="mt-3 text-white/70">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Program: five phases that stack as you scroll. A real sequence, so it is numbered. */}
      <section className="bg-white px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-3xl text-[2.2rem] font-extrabold leading-tight text-ink sm:text-[3.4rem]">{t.program.title}</h2>
          <p className="mt-5 max-w-2xl text-lg text-ink-soft">{t.program.subtitle}</p>
          <div className="mt-6 pb-16">
            <StickyCards
              cards={t.program.phases.map((p, i) => {
                const l = phaseLooks[i];
                return (
                  <article
                    key={p.name}
                    className="grid min-h-[22rem] gap-8 rounded-[2rem] border border-black/5 p-8 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.5)] sm:grid-cols-[1fr_1fr] sm:p-12"
                    style={{ background: l.bg, color: l.fg }}
                  >
                    <div className="flex flex-col justify-between gap-8">
                      <p className="font-[family-name:var(--font-display)] text-7xl font-extrabold sm:text-8xl" style={{ color: l.sub }}>
                        {nf.format(i + 1)}
                      </p>
                      <div>
                        <p className="text-sm opacity-70">
                          {t.program.days} {p.days}
                        </p>
                        <h3 className="mt-1 text-3xl font-extrabold sm:text-4xl">{p.name}</h3>
                        <p className="mt-3 text-lg opacity-85">{p.goal}</p>
                      </div>
                    </div>
                    <div className="self-end">
                      <p className="mb-3 text-sm font-semibold opacity-70">{h.posters.outputs}</p>
                      <ul className="grid gap-2">
                        {p.outputs.map((o) => (
                          <li key={o} className="border-b py-2 text-lg" style={{ borderColor: l.fg + "26" }}>
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            />
          </div>
        </div>
      </section>

      {/* Services: eight panels, the one you point at opens. */}
      <section className="bg-paper px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-[2.2rem] font-extrabold leading-tight text-ink sm:text-[3.4rem]">{h.services.title}</h2>
            <ButtonLink href="/services" variant="secondary">
              {h.services.more}
            </ButtonLink>
          </div>
          <HoverExpand
            items={t.services.items.map((s, i) => ({
              id: s.id,
              title: s.title,
              body: s.body,
              href: `/services#${s.id}`,
              bg: serviceLooks[i % serviceLooks.length][0],
              fg: serviceLooks[i % serviceLooks.length][1],
            }))}
          />
        </div>
      </section>

      {/* The loop: four stages that feed each other, next to the ThreeUI orbital sphere. */}
      <section id="how" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-ink sm:text-[2.6rem]">{h.mechanism.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-ink-soft">{h.mechanism.subtitle}</p>
            <ol className="mt-10 grid gap-6">
              {h.mechanism.steps.map((s) => (
                <li key={s.title} className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-line pb-6 last:border-0">
                  <h3 className="text-2xl font-bold text-fuchsia-brand">{s.title}</h3>
                  <p className="text-ink-soft">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <ThreeUIVisual kind="orbital" label={h.mechanism.title} className="aspect-[4/3.6] w-full rounded-3xl" />
        </div>
      </section>

      {/* What you will see in your dashboard. */}
      <section className="bg-paper px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-white p-6 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{h.kpis.title}</h2>
              <p className="mt-4 text-muted">{h.kpis.subtitle}</p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
                {h.kpis.items.map((k) => (
                  <div key={k.label}>
                    <dt className="font-semibold text-ink">{k.label}</dt>
                    <dd className="text-sm text-muted">{k.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-ink-soft">{h.kpis.chartTitle}</p>
              <AreaChart
                locale={locale}
                label={h.kpis.chartTitle}
                height={260}
                series={[
                  { name: h.kpis.items[0].label, values: sample, color: "#0369a1" },
                  { name: h.kpis.items[1].label, values: sample2, color: "#7dd3fc" },
                ]}
                xLabels={[locale === "ar" ? "اليوم 1" : "Day 1", locale === "ar" ? "اليوم 30" : "Day 30"]}
              />
              <p className="mt-3 text-xs text-muted">{h.kpis.chartNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leads */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{h.leads.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-ink-soft">{h.leads.body}</p>
          </div>
          <ul className="grid content-start border-t border-line">
            {h.leads.points.map((p) => (
              <li key={p} className="flex items-center gap-4 border-b border-line py-5 text-lg text-ink">
                <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-fuchsia-brand" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Transparent pricing (ui-ux-pro-max conversion pattern). */}
      <section className="bg-paper px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-3xl font-bold text-ink sm:text-[2.6rem]">{h.posters.pricingTitle}</h2>
            <ButtonLink href="/pricing" variant="secondary">
              {h.posters.pricingMore}
            </ButtonLink>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {t.pricing.plans.map((p) => (
              <li key={p.id} className={`rounded-2xl border p-7 ${p.id === "growth" ? "border-night bg-night text-white" : "border-line bg-white text-ink"}`}>
                <p className="text-lg font-semibold" dir="ltr">{p.name}</p>
                <p className={`mt-1 text-sm ${p.id === "growth" ? "text-white/70" : "text-muted"}`}>{p.desc}</p>
                <p className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold">
                  {p.price ? nf.format(p.price) : t.pricing.custom}
                  {p.price && <span className={`ms-2 text-sm font-normal ${p.id === "growth" ? "text-white/70" : "text-muted"}`}>{h.posters.perMonth}</span>}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{t.pricing.subtitle}</p>
        </div>
      </section>

      <CtaBand title={h.cta.title} body={h.cta.body} button={h.cta.button} />
    </>
  );
}
