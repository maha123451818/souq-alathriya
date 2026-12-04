import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { getDictionary } from "@/i18n/server";
import { getSkill, skills } from "@/skills";
import { Badge, Card, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";

export function generateStaticParams() {
  return skills.map((s) => ({ id: s.id }));
}

type JsonSchema = { properties?: Record<string, { type?: string | string[]; description?: string }>; required?: string[] };

export default async function SkillDetail({ params }: PageProps<"/admin/skills/[id]">) {
  const { id } = await params;
  const skill = getSkill(id);
  if (!skill) notFound();
  const { t, locale } = await getDictionary();
  const s = t.admin.skills;
  const lang = locale === "en" ? "en" : "ar";
  const schema = z.toJSONSchema(skill.input, { io: "input", unrepresentable: "any" }) as JsonSchema;
  const out = z.toJSONSchema(skill.output, { unrepresentable: "any" }) as JsonSchema;
  const fields = (js: JsonSchema) => Object.entries(js.properties ?? {}).map(([k, v]) => ({ k, type: Array.isArray(v.type) ? v.type.join("|") : (v.type ?? "object"), desc: v.description, req: js.required?.includes(k) }));

  return (
    <>
      <Link href="/admin/skills" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-fuchsia-deep">
        <Icon name="arrow" className="size-4 ltr:-scale-x-100" />
        {s.title}
      </Link>
      <PageHeader
        title={lang === "ar" ? skill.nameAr : skill.name}
        subtitle={skill.description[lang]}
        actions={<><Badge tone="neutral">{skill.category}</Badge><Badge tone="neutral">v{skill.version}</Badge>{skill.approval && <Badge tone="warn">{s.requiresApproval}: {skill.approval}</Badge>}</>}
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold text-ink">{s.inputs}</h2>
          <ul className="grid gap-2 text-sm" dir="ltr">
            {fields(schema).map((f) => (
              <li key={f.k} className="flex flex-wrap gap-2 rounded-xl bg-mist px-3 py-2">
                <code className="font-semibold text-ink">{f.k}{f.req ? "*" : ""}</code>
                <span className="text-muted">{f.type}</span>
                {f.desc && <span className="w-full text-xs text-ink-soft">{f.desc}</span>}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold text-ink">{s.steps}</h2>
          <ol className="grid gap-2">
            {skill.steps.map((step, i) => (
              <li key={step} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-petal text-xs font-bold text-fuchsia-deep">{i + 1}</span><span className="text-ink-soft">{step}</span></li>
            ))}
          </ol>
        </Card>
        <Card className="xl:col-span-2">
          <h2 className="mb-3 font-semibold text-ink">{s.instructions}</h2>
          <pre dir="ltr" className="overflow-auto whitespace-pre-wrap rounded-2xl bg-ink p-5 text-sm leading-relaxed text-white/90">{skill.instructions}</pre>
        </Card>
        <Card>
          <h2 className="mb-1 font-semibold text-ink">{s.output}</h2>
          <p className="mb-3 text-sm text-ink-soft">{skill.outputFormat}</p>
          <ul className="flex flex-wrap gap-2 text-sm" dir="ltr">
            {fields(out).map((f) => <li key={f.k} className="rounded-full border border-line px-3 py-1"><code>{f.k}</code> <span className="text-muted">{f.type}</span></li>)}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold text-ink">{s.quality}</h2>
          <ul className="grid gap-2">{skill.quality.map((q) => <li key={q} className="flex gap-2 text-ink-soft"><Icon name="check" className="mt-1 size-4 shrink-0 text-ok" />{q}</li>)}</ul>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold text-ink">{s.errors}</h2>
          <ul className="grid gap-2">{skill.errors.map((e) => <li key={e.when} className="rounded-xl bg-mist p-3 text-sm"><p className="font-medium text-ink">{e.when}</p><p className="text-ink-soft">← {e.then}</p></li>)}</ul>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold text-ink">{s.collaborates}</h2>
          <ul className="flex flex-wrap gap-2">
            {skill.collaborators.map((c) => {
              const other = getSkill(c);
              return <li key={c}><Link href={`/admin/skills/${c}`} className="inline-block rounded-full bg-petal px-3 py-1.5 text-sm font-medium text-fuchsia-deep hover:bg-blush">{other ? (lang === "ar" ? other.nameAr : other.name) : c}</Link></li>;
            })}
          </ul>
          <p className="mt-4 text-xs text-muted" dir="ltr">sources: {skill.dataSources.join(", ")}</p>
        </Card>
      </div>
    </>
  );
}
