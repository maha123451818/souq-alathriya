"use client";

import { useActionState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/ar";
import { submitContact, type FormResult } from "@/lib/forms/public-actions";
import { Button } from "@/components/ui";
import { Field, FormMessage, Input, Textarea } from "@/components/ui/form";

export function ContactForm({ t, common }: { t: Dictionary["contact"]; common: Dictionary["common"] }) {
  const [state, action, pending] = useActionState<FormResult, FormData>(submitContact, undefined);
  const errors = state && !state.ok ? state.errors : {};
  const v = (state && !state.ok ? state.values : undefined) ?? {};
  const msg = (code?: string) =>
    code ? (code === "phoneOrEmail" ? t.phoneOrEmail : ((common as Record<string, string>)[code] ?? common.required)) : undefined;

  if (state?.ok)
    return (
      <div className="grid gap-2 py-6 text-center" role="status">
        <h2 className="text-2xl font-bold text-ink">{t.successTitle}</h2>
        <p className="text-ink-soft">{t.successBody}</p>
      </div>
    );

  return (
    <form action={action} noValidate className="grid gap-5">
      <Field label={t.name} htmlFor="name" error={msg(errors.name)} required>
        <Input id="name" name="name" defaultValue={v.name} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.phone} htmlFor="phone" error={msg(errors.phone)}>
          <Input id="phone" name="phone" defaultValue={v.phone} type="tel" dir="ltr" autoComplete="tel" placeholder="05xxxxxxxx" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
        </Field>
        <Field label={t.email} htmlFor="email" error={msg(errors.email)}>
          <Input id="email" name="email" defaultValue={v.email} type="email" dir="ltr" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        </Field>
      </div>
      <Field label={t.message} htmlFor="message" error={msg(errors.message)} required>
        <Textarea id="message" name="message" defaultValue={v.message} rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
      </Field>
      {errors._ && <FormMessage tone="err">{common.errorBody}</FormMessage>}
      <Button type="submit" disabled={pending} className="justify-self-start">
        {pending ? common.sending : t.send}
      </Button>
    </form>
  );
}
