import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Card } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { Band, PageHero } from "@/components/marketing/blocks";
import { ContactForm } from "@/components/forms/contact-form";
import { ThreeUIVisual } from "@/components/visuals/threeui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.contact.eyebrow} | ${t.common.brand}` };
}

export default async function ContactPage() {
  const { t } = await getDictionary();
  const c = t.contact;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <Band className="pt-0 sm:pt-0">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Card className="p-6 sm:p-10">
            <ContactForm t={c} common={t.common} />
          </Card>
          <div className="grid gap-6">
            <ThreeUIVisual kind="orbital" className="min-h-64 rounded-[2rem]" />
            <Card>
              <h2 className="flex items-center gap-2 font-semibold text-ink">
                <Icon name="calendar" className="size-5 text-fuchsia-brand" />
                {c.hoursTitle}
              </h2>
              <p className="mt-2 text-ink-soft">{c.hours}</p>
            </Card>
          </div>
        </div>
      </Band>
    </>
  );
}
