import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/marketing/blocks";
import { ThreeUIVisual } from "@/components/visuals/threeui";
import { AreaChart } from "@/components/visuals/charts";

const channels = ["Instagram", "TikTok", "WhatsApp", "Snapchat", "Meta Ads", "Google Ads"];
const channelColor: Record<string, string> = { Instagram: "#e1306c", WhatsApp: "#25d366", TikTok: "#69c9d0", Snapchat: "#fffc00" };

// Illustrative series for the dashboard example (not client data; labelled on the page).
const sample = Array.from({ length: 30 }, (_, i) => Math.round(120 + i * 6 + Math.sin(i / 2.2) * 22));
const sample2 = sample.map((v, i) => Math.round(v * 0.32 + Math.cos(i / 3) * 6));

export default async function HomePage() {
  const { t, locale } = await getDictionary();
  const h = t.home;
  const nf = new Intl.NumberFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-US");

  return (
    <>
      {/* Hero: followers stream in and become orders. The feed arriving is the page's one motion moment. */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <ThreeUIVisual kind="stream" className="!absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-night via-night/80 to-night/30" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-24">
          <div>
            <p className="text-[15px] font-medium text-saffron">{h.eyebrow}</p>
            <h1 className="mt-5 text-[2.7rem] font-extrabold leading-[1.2] sm:text-[4.25rem] sm:leading-[1.15]">
              {h.title} {h.titleAccent}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-[1.85] text-white/72 sm:text-xl">{h.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/audit" size="lg">
                {h.ctaPrimary}
              </ButtonLink>
              <ButtonLink href="/program" size="lg" variant="ghost" className="border border-white/20 text-white hover:bg-white/10 hover:text-white">
                {h.ctaSecondary}
              </ButtonLink>
            </div>
            <p className="mt-12 text-sm text-white/50">{h.channels}</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-white/80" dir="ltr">
              {channels.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-night-soft/70 p-5 shadow-(--shadow-soft) backdrop-blur-md sm:p-6">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{h.feed.title}</p>
              <span className="flex items-center gap-2 text-sm text-white/60">
                <span className="size-2 rounded-full bg-[#25d366]" aria-hidden />
                {h.heroCard.day} 14/30
              </span>
            </div>
            <ol className="mt-5 grid gap-3" aria-label={h.feed.title}>
              {h.feed.items.map((o, i) => (
                <li
                  key={o.product}
                  className="order-in flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 text-ink"
                  style={{ animationDelay: `${400 + i * 550}ms` }}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-night text-[11px] font-bold" style={{ color: channelColor[o.channel] }} dir="ltr">
                    {o.channel.slice(0, 2)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{o.product}</p>
                    <p className="text-sm text-muted">
                      {o.city}، {o.channel}
                    </p>
                  </div>
                  <p className="shrink-0 font-[family-name:var(--font-display)] text-lg font-bold tabular-nums">
                    {nf.format(o.amount)} <span className="text-xs font-medium text-muted">{h.feed.currency}</span>
                  </p>
                </li>
              ))}
              <li className="order-in flex items-center justify-between gap-3 rounded-2xl border border-approval/40 bg-approval/15 px-4 py-3" style={{ animationDelay: `${400 + h.feed.items.length * 550}ms` }}>
                <span className="font-medium">{h.feed.approval}</span>
                <Link href="/login" className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4">
                  {t.nav.login}
                </Link>
              </li>
            </ol>
            <p className="mt-4 text-xs text-white/45">{h.feed.note}</p>
          </div>
        </div>
      </section>

      {/* Program: a real sequence, so it gets a ruler and numbers. */}
      <section className="bg-paper px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title={t.program.title} subtitle={t.program.subtitle} />
            <ButtonLink href="/program" variant="secondary" className="mb-12">
              {h.ctaSecondary}
            </ButtonLink>
          </div>
          <div aria-hidden className="mb-3 hidden grid-cols-30 items-end gap-[3px] md:grid">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className={`rounded-sm ${(i + 1) % 5 === 0 ? "h-4 bg-night" : "h-2 bg-blush"}`} />
            ))}
          </div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-5">
            {t.program.phases.map((p, i) => (
              <li key={p.name} className="bg-white p-6">
                <p className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-saffron">{nf.format(i + 1)}</span>
                  <span className="text-sm text-muted">
                    {t.program.days} {p.days}
                  </span>
                </p>
                <h3 className="mt-4 text-lg font-bold text-ink">{p.name}</h3>
                <p className="mt-2 text-[15px] text-muted">{p.goal}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services as a plain list: eight things we do, no decoration. */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionHeading title={h.services.title} />
            <ButtonLink href="/services" variant="secondary" className="-mt-4">
              {h.services.more}
            </ButtonLink>
          </div>
          <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
            {t.services.items.map((s) => (
              <li key={s.id} className="border-b border-line">
                <Link href={`/services#${s.id}`} className="group block py-6">
                  <h3 className="text-xl font-bold text-ink group-hover:text-fuchsia-brand">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{s.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitments: the engine rules, said plainly. */}
      <section className="bg-night px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-[2.5rem]">{h.rules.title}</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {h.rules.items.map((r) => (
              <li key={r.title} className="border-s-2 border-saffron ps-6">
                <h3 className="text-xl font-bold">{r.title}</h3>
                <p className="mt-3 text-white/65">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The loop: four stages that feed each other. */}
      <section id="how" className="bg-paper px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading title={h.mechanism.title} subtitle={h.mechanism.subtitle} />
            <ol className="grid gap-6">
              {h.mechanism.steps.map((s) => (
                <li key={s.title} className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-line pb-6 last:border-0">
                  <h3 className="text-2xl font-extrabold text-fuchsia-brand">{s.title}</h3>
                  <p className="text-ink-soft">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <ThreeUIVisual kind="orbital" label={h.mechanism.title} props={{ hue: 0, scale: 1.1 }} className="aspect-[4/3.6] w-full rounded-3xl" />
        </div>
      </section>

      {/* What you will see in your dashboard. */}
      <section className="bg-paper px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl rounded-3xl border border-line bg-white p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="text-3xl font-bold text-ink">{h.kpis.title}</h2>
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
                  { name: h.kpis.items[0].label, values: sample, color: "#2e2a78" },
                  { name: h.kpis.items[1].label, values: sample2, color: "#e3a23b" },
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
          <SectionHeading title={h.leads.title} subtitle={h.leads.body} />
          <ul className="grid content-start gap-0 border-t border-line">
            {h.leads.points.map((p) => (
              <li key={p} className="flex items-center gap-4 border-b border-line py-5 text-lg text-ink">
                <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-saffron" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={h.cta.title} body={h.cta.body} button={h.cta.button} />
    </>
  );
}
