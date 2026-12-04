import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Icon, type IconName } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Band, CtaBand, PageHero } from "@/components/marketing/blocks";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.services.eyebrow} | ${t.common.brand}` };
}

export default async function ServicesPage() {
  const { t } = await getDictionary();
  const s = t.services;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
      <Band>
        <ul className="grid gap-5 md:grid-cols-2">
          {s.items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={(i % 2) * 80}>
              <article id={item.id} className="group h-full scroll-mt-28 rounded-(--radius-card) border border-line bg-white p-7 transition hover:border-blush hover:shadow-(--shadow-soft) sm:p-9">
                <div className="flex items-start gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-petal text-fuchsia-brand transition group-hover:bg-fuchsia-brand group-hover:text-white">
                    <Icon name={item.id as IconName} className="size-6" />
                  </span>
                  <div>
                    <span className="text-sm font-medium text-muted">0{i + 1}</span>
                    <h2 className="text-2xl font-bold text-ink">{item.title}</h2>
                    <p className="mt-2 text-lg text-ink-soft">{item.body}</p>
                  </div>
                </div>
                <div className="mt-7 border-t border-line pt-5">
                  <p className="mb-3 text-sm font-semibold text-ink">{s.deliverables}</p>
                  <ul className="flex flex-wrap gap-2">
                    {item.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-1.5 text-sm text-ink-soft">
                        <Icon name="check" className="size-4 text-fuchsia-brand" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Band>
      <CtaBand title={t.home.cta.title} body={t.home.cta.body} button={t.home.cta.button} />
    </>
  );
}
