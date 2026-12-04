import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { getSession } from "@/lib/auth/session";
import { adminSkillStates } from "@/lib/data";
import { setSkillEnabled } from "@/lib/admin/actions";
import { isAIConfigured } from "@/lib/ai/provider";
import { skillCategories, skills } from "@/skills";
import { Badge, FormMessageInline, PageHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

const categoryLabel: Record<string, { ar: string; en: string }> = {
  research: { ar: "البحث", en: "Research" }, strategy: { ar: "الاستراتيجية", en: "Strategy" }, creative: { ar: "الإبداع", en: "Creative" },
  conversion: { ar: "التحويل", en: "Conversion" }, acquisition: { ar: "جذب العملاء", en: "Acquisition" }, crm: { ar: "إدارة العملاء", en: "CRM" }, analytics: { ar: "التحليلات", en: "Analytics" },
};

export default async function SkillsPage() {
  const { t, locale } = await getDictionary();
  const s = t.admin.skills;
  const [states, session] = await Promise.all([adminSkillStates(), getSession()]);
  const isAdmin = session?.user.role === "admin";
  const lang = locale === "en" ? "en" : "ar";
  return (
    <>
      <PageHeader title={s.title} subtitle={s.subtitle} actions={<Badge tone="pink">{skills.length}</Badge>} />
      {!isAIConfigured() && <FormMessageInline>{s.aiMissing}</FormMessageInline>}
      <div className="grid gap-8">
        {skillCategories.map((cat) => (
          <section key={cat}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">{categoryLabel[cat][lang]}</h2>
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {skills.filter((k) => k.category === cat).map((k) => {
                const enabled = states[k.id] ?? true;
                return (
                  <li key={k.id} className={cn("flex flex-col rounded-(--radius-card) border bg-white p-5 transition", enabled ? "border-line hover:border-blush" : "border-dashed border-line opacity-70")}>
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/admin/skills/${k.id}`} className="group">
                        <h3 className="font-semibold text-ink group-hover:text-fuchsia-deep">{lang === "ar" ? k.nameAr : k.name}</h3>
                        <p className="text-xs text-muted" dir="ltr">{k.name} · v{k.version}</p>
                      </Link>
                      {k.approval && <Badge tone="warn">{s.requiresApproval}</Badge>}
                    </div>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{k.description[lang]}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <Badge tone={enabled ? "ok" : "neutral"}>{enabled ? s.enabled : s.disabled}</Badge>
                      {isAdmin && (
                        <form action={setSkillEnabled}>
                          <input type="hidden" name="id" value={k.id} />
                          <input type="hidden" name="enabled" value={enabled ? "0" : "1"} />
                          <button className="text-sm font-medium text-fuchsia-deep hover:underline">{enabled ? t.admin.workflows.deactivate : t.admin.workflows.activate}</button>
                        </form>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
