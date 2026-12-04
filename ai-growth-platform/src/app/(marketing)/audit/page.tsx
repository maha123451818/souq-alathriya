import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { Band, PageHero } from "@/components/marketing/blocks";
import { AuditForm } from "@/components/forms/audit-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.audit.eyebrow} | ${t.common.brand}` };
}

export default async function AuditPage() {
  const { t } = await getDictionary();
  return (
    <>
      <PageHero eyebrow={t.audit.eyebrow} title={t.audit.title} subtitle={t.audit.subtitle} />
      <Band className="pt-0 sm:pt-0">
        <AuditForm t={t.audit} common={t.common} />
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">{t.footer.principles}</p>
      </Band>
    </>
  );
}
