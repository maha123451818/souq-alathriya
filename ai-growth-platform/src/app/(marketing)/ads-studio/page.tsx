import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Card, SectionHeading } from "@/components/ui";
import { Icon, type IconName } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Band, CtaBand, PageHero } from "@/components/marketing/blocks";
import { CardStack } from "@/components/skiper/card-stack";
import { Poster } from "@/components/marketing/poster";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.studio.eyebrow} | ${t.common.brand}` };
}

const formatIcons: IconName[] = ["studio", "megaphone", "users", "sparkle"];
// Each mock ad gets its own colour story; the "product" is drawn with CSS, no stock photos.
const looks = [
  { bg: "from-[#e0f2fe] to-[#bae6fd]", bottle: "from-[#0369a1] to-[#7dd3fc]" },
  { bg: "from-[#0f172a] to-[#0369a1]", bottle: "from-[#7dd3fc] to-[#f5e3c2]" },
  { bg: "from-[#f8fafc] to-[#e7efe9]", bottle: "from-[#0369a1] to-[#7dd3fc]" },
  { bg: "from-[#ffffff] to-[#e0f2fe]", bottle: "from-[#0f172a] to-[#0369a1]" },
];

function Product({ i }: { i: number }) {
  const l = looks[i % looks.length];
  return (
    <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden bg-gradient-to-br ${l.bg}`}>
      <span aria-hidden className="absolute -end-10 -top-10 size-40 rounded-full bg-white/30 blur-2xl" />
      <div className="relative flex flex-col items-center motion-safe:animate-[float_6s_ease-in-out_infinite]">
        <span className="h-6 w-10 rounded-t-md bg-ink/80" />
        <span className={`h-32 w-24 rounded-[1.6rem] bg-gradient-to-b ${l.bottle} shadow-[0_30px_40px_-20px_rgb(0_0_0/0.45)]`} />
        <span className="mt-3 h-2 w-28 rounded-full bg-black/10 blur-sm" />
      </div>
    </div>
  );
}

export default async function StudioPage() {
  const { t } = await getDictionary();
  const s = t.studio;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />

      <Band>
        <SectionHeading eyebrow={s.eyebrow} title={s.formatsTitle} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.formats.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 70}>
              <Card className="h-full">
                <span className="grid size-12 place-items-center rounded-2xl bg-petal text-fuchsia-brand">
                  <Icon name={formatIcons[i]} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-muted">{f.body}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Band>

      <Band tone="mist">
        <SectionHeading eyebrow={t.common.demo} title={s.examplesTitle} subtitle={s.note} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.examples.map((ex, i) => (
            <Reveal as="li" key={ex.hook} delay={i * 80}>
              <article className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-(--shadow-card)">
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    <span className="size-7 rounded-full bg-night" />
                    {t.common.brand}
                  </span>
                  <span className="rounded-full bg-petal px-2.5 py-0.5 text-xs font-medium text-fuchsia-deep" dir="ltr">{ex.platform}</span>
                </div>
                {ex.platform === "WhatsApp" ? (
                  <div className="grid aspect-[4/5] content-center gap-3 bg-[#efe7dd] p-5">
                    <p className="max-w-[85%] justify-self-start rounded-2xl rounded-ss-sm bg-white p-3 text-sm text-ink shadow-sm">{ex.hook}</p>
                    <span className="justify-self-start rounded-full bg-[#1f8f5f] px-4 py-2 text-sm font-medium text-white">{ex.cta}</span>
                  </div>
                ) : (
                  <Product i={i} />
                )}
                <div className="grid gap-2 p-4">
                  <span className="text-xs font-medium text-muted">{ex.type}</span>
                  <p className="font-semibold leading-snug text-ink">«{ex.hook}»</p>
                  <span className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-fuchsia-brand">
                    {ex.cta}
                    <Icon name="arrow" className="size-4 rtl:-scale-x-100" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Band>

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="start" eyebrow={s.eyebrow} title={s.flowTitle} />
            <ol className="grid gap-3">
              {s.flow.map((step, i) => (
                <Reveal as="li" key={step} delay={i * 70}>
                  <div className={`flex items-center gap-4 rounded-2xl border p-4 ${i === 3 ? "border-fuchsia-brand bg-petal" : "border-line bg-white"}`}>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full font-bold ${i === 3 ? "bg-fuchsia-brand text-white" : "bg-mist text-fuchsia-deep"}`}>
                      {i === 3 ? <Icon name="approve" className="size-5" /> : i + 1}
                    </span>
                    <span className="text-lg font-medium text-ink">{step}</span>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="flex flex-col items-center">
            <CardStack labels={t.home.posters.controls} label={t.home.posters.label} slides={t.home.posters.items.map((p, i) => <Poster key={p.title} item={p} i={i} brand={t.common.brand} />)} />
            <p className="mt-8 text-sm text-muted">{t.home.posters.hint}</p>
          </div>
        </div>
      </Band>
      <CtaBand title={t.home.cta.title} body={t.home.cta.body} button={t.home.cta.button} />
    </>
  );
}
