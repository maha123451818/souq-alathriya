"use client";

import { useState, useTransition } from "react";
import type { Dictionary } from "@/i18n/dictionaries/ar";
import { auditRequestSchema, auditSteps, channelValues, fieldErrors, type AuditRequestInput } from "@/lib/validation/schemas";
import { submitAuditRequest } from "@/lib/forms/public-actions";
import { Button, Card } from "@/components/ui";
import { Field, FormMessage, Input, Select, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icons";
import { cn, fill } from "@/lib/utils";

type Values = Record<string, string | boolean | string[]>;
const initial: Values = {
  businessName: "", contactName: "", phone: "", email: "", industry: "", productsSummary: "", bestSeller: "",
  audience: "", channels: [], storeUrl: "", instagram: "", tiktok: "", budget: "", goals: "", consent: false,
};

export function AuditForm({ t, common }: { t: Dictionary["audit"]; common: Dictionary["common"] }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<{ id: string; name: string } | null>(null);
  const [pending, start] = useTransition();
  const total = auditSteps.length;

  const msg = (code?: string) => (code ? ((common as Record<string, string>)[code] ?? common.required) : undefined);
  const set = (k: string, v: Values[string]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k])
      setErrors((prev) => {
        const next = { ...prev };
        delete next[k];
        return next;
      });
  };

  function validate(fields: (keyof AuditRequestInput)[]) {
    const r = auditRequestSchema.safeParse(values);
    if (r.success) return {};
    const all = fieldErrors(r.error);
    return Object.fromEntries(Object.entries(all).filter(([k]) => fields.includes(k as keyof AuditRequestInput)));
  }

  function next() {
    const e = validate(auditSteps[step]);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    if (step < total - 1) setStep(step + 1);
    else
      start(async () => {
        const res = await submitAuditRequest(values);
        if (res?.ok) setDone({ id: res.id ?? "", name: String(values.contactName) });
        else if (res) {
          setErrors(res.errors);
          const first = auditSteps.findIndex((s) => s.some((f) => res.errors[f]));
          if (first >= 0) setStep(first);
        }
      });
  }

  if (done)
    return (
      <Card className="mx-auto max-w-xl p-10 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-petal text-fuchsia-brand">
          <Icon name="check" className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold text-ink">{t.successTitle}</h2>
        <p className="mt-3 text-ink-soft">{fill(t.successBody, { name: done.name })}</p>
        <p className="mt-6 text-sm text-muted">
          {t.reference}: <span className="font-mono text-ink" dir="ltr">{done.id.slice(0, 12)}</span>
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => { setValues(initial); setStep(0); setDone(null); }}>
          {t.another}
        </Button>
      </Card>
    );

  const f = t.fields;
  const text = (name: keyof typeof f, opts: { required?: boolean; type?: string; dir?: "ltr"; area?: boolean; placeholder?: string } = {}) => (
    <Field label={f[name]} htmlFor={name} error={msg(errors[name])} required={opts.required}>
      {opts.area ? (
        <Textarea id={name} name={name} value={String(values[name])} onChange={(e) => set(name, e.target.value)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />
      ) : (
        <Input id={name} name={name} type={opts.type ?? "text"} dir={opts.dir} placeholder={opts.placeholder} value={String(values[name])} onChange={(e) => set(name, e.target.value)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />
      )}
    </Field>
  );

  return (
    <Card className="mx-auto max-w-3xl p-6 sm:p-10">
      {/* Stepper */}
      <ol className="mb-8 grid grid-cols-5 gap-2" aria-label={fill(t.stepOf, { n: step + 1, total })}>
        {t.steps.map((label, i) => (
          <li key={label} className="grid gap-2">
            <span className={cn("h-1.5 rounded-full transition-colors duration-500", i <= step ? "bg-fuchsia-brand" : "bg-petal")} />
            <span className={cn("hidden text-xs sm:block", i === step ? "font-semibold text-fuchsia-deep" : "text-muted")}>{label}</span>
          </li>
        ))}
      </ol>
      <p className="mb-6 text-sm text-muted" aria-live="polite">
        {fill(t.stepOf, { n: step + 1, total })} · <span className="font-semibold text-ink">{t.steps[step]}</span>
      </p>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
        className="grid gap-5"
      >
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {text("businessName", { required: true })}
            {text("contactName", { required: true })}
            {text("phone", { required: true, type: "tel", dir: "ltr", placeholder: "05xxxxxxxx" })}
            {text("email", { type: "email", dir: "ltr" })}
            <Field label={f.industry} htmlFor="industry" error={msg(errors.industry)} required className="sm:col-span-2">
              <Select id="industry" value={String(values.industry)} onChange={(e) => set("industry", e.target.value)} aria-invalid={!!errors.industry}>
                <option value="">{t.choose}</option>
                {t.industries.map((o) => <option key={o}>{o}</option>)}
              </Select>
            </Field>
          </div>
        )}
        {step === 1 && (
          <>
            {text("productsSummary", { required: true, area: true })}
            {text("bestSeller")}
          </>
        )}
        {step === 2 && (
          <>
            {text("audience", { required: true, area: true })}
            <fieldset className="grid gap-2">
              <legend className="mb-1.5 text-sm font-medium text-ink">
                {f.channels}<span className="ms-0.5 text-fuchsia-brand" aria-hidden>*</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {channelValues.map((c) => {
                  const on = (values.channels as string[]).includes(c);
                  return (
                    <label key={c} className={cn("cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition has-focus-visible:ring-4 has-focus-visible:ring-fuchsia-brand/20", on ? "border-fuchsia-brand bg-fuchsia-brand text-white" : "border-line bg-white text-ink-soft hover:border-blush")}>
                      <input type="checkbox" id={c === channelValues[0] ? "channels" : undefined} className="sr-only" checked={on} onChange={() => set("channels", on ? (values.channels as string[]).filter((x) => x !== c) : [...(values.channels as string[]), c])} />
                      {t.channelOptions[c]}
                    </label>
                  );
                })}
              </div>
              {errors.channels && <p className="text-sm text-err" role="alert">{msg(errors.channels)}</p>}
            </fieldset>
          </>
        )}
        {step === 3 && (
          <>
            {text("storeUrl", { type: "url", dir: "ltr", placeholder: "https://" })}
            <div className="grid gap-5 sm:grid-cols-2">
              {text("instagram", { dir: "ltr", placeholder: "@" })}
              {text("tiktok", { dir: "ltr", placeholder: "@" })}
            </div>
          </>
        )}
        {step === 4 && (
          <>
            <Field label={f.budget} htmlFor="budget" error={msg(errors.budget)} required>
              <Select id="budget" value={String(values.budget)} onChange={(e) => set("budget", e.target.value)} aria-invalid={!!errors.budget}>
                <option value="">{t.choose}</option>
                {t.budgets.map((o) => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            {text("goals", { required: true, area: true })}
            <label className="flex items-start gap-3 text-sm text-ink-soft">
              <input id="consent" type="checkbox" className="mt-1 size-5 accent-fuchsia-brand" checked={Boolean(values.consent)} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!errors.consent} />
              <span>
                {t.consent}
                {errors.consent && <span className="block text-err" role="alert">{msg(errors.consent)}</span>}
              </span>
            </label>
          </>
        )}

        {errors._ && <FormMessage tone="err">{t.errorSubmit}</FormMessage>}

        <div className="mt-2 flex items-center justify-between gap-3">
          <Button type="button" variant="ghost" onClick={() => setStep(step - 1)} disabled={step === 0} className={step === 0 ? "invisible" : ""}>
            {common.back}
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? common.sending : step === total - 1 ? common.submit : common.next}
            {!pending && <Icon name="arrow" className="size-4 rtl:-scale-x-100" />}
          </Button>
        </div>
      </form>
    </Card>
  );
}
