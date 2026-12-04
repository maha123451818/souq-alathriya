import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Icon, type IconName } from "@/components/ui/icons";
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
        <ul className="border-t border-line">
          {s.items.map((item) => (
            <li key={item.id} id={item.id} className="grid scroll-mt-28 gap-6 border-b border-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
              <div className="flex items-start gap-4">
                <Icon name={item.id as IconName} className="mt-1.5 size-6 shrink-0 text-fuchsia-brand" />
                <div>
                  <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{item.title}</h2>
                  <p className="mt-2 text-lg text-ink-soft">{item.body}</p>
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-semibold text-muted">{s.deliverables}</p>
                <ul className="grid gap-2 sm:grid-cols-3">
                  {item.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-ink">
                      <Icon name="check" className="size-4 shrink-0 text-saffron-deep" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Band>
      <CtaBand title={t.home.cta.title} body={t.home.cta.body} button={t.home.cta.button} />
    </>
  );
}
