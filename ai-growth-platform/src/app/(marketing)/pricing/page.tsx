import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Band, PageHero } from "@/components/marketing/blocks";
import { cn, formatNumber } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.pricing.eyebrow} | ${t.common.brand}` };
}

export default async function PricingPage() {
  const { t, locale } = await getDictionary();
  const p = t.pricing;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
      <Band className="pt-4 sm:pt-6">
        <ul className="grid items-stretch gap-6 lg:grid-cols-3">
          {p.plans.map((plan, i) => {
            const featured = plan.id === "growth";
            return (
              <Reveal as="li" key={plan.id} delay={i * 90}>
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-[2rem] border p-8 transition",
                    featured ? "border-transparent bg-gradient-to-b from-fuchsia-deep to-fuchsia-brand text-white shadow-[0_30px_80px_-30px_rgb(209_22_111/0.7)] lg:-translate-y-3" : "border-line bg-white",
                  )}
                >
                  {featured && <span className="absolute -top-3.5 start-8 rounded-full bg-white px-3 py-1 text-xs font-bold text-fuchsia-deep shadow">{p.popular}</span>}
                  <h2 className="text-2xl font-bold" dir="ltr">{plan.name}</h2>
                  <p className={cn("mt-1", featured ? "text-white/80" : "text-muted")}>{plan.desc}</p>
                  <p className="mt-7 flex items-baseline gap-2">
                    {plan.price === null ? (
                      <span className="text-4xl font-bold">{p.custom}</span>
                    ) : (
                      <>
                        <span className="text-5xl font-bold tabular-nums">{formatNumber(plan.price, locale)}</span>
                        <span className={featured ? "text-white/80" : "text-muted"}>{t.common.sar} / {t.common.perMonth}</span>
                      </>
                    )}
                  </p>
                  <ul className="mt-8 grid flex-1 content-start gap-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", featured ? "bg-white/20" : "bg-petal text-fuchsia-brand")}>
                          <Icon name="check" className="size-3.5" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={plan.price === null ? "/contact" : "/audit"}
                    variant={featured ? "secondary" : "primary"}
                    className={cn("mt-9 w-full", featured && "border-white text-fuchsia-deep")}
                  >
                    {plan.price === null ? p.talk : p.choose}
                  </ButtonLink>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Band>
      <Band tone="mist">
        <SectionHeading title={p.faqTitle} />
        <div className="mx-auto grid max-w-3xl gap-3">
          {p.faq.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white p-5 open:shadow-(--shadow-card)">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink">
                {f.q}
                <Icon name="plus" className="size-5 shrink-0 text-fuchsia-brand transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </Band>
    </>
  );
}
