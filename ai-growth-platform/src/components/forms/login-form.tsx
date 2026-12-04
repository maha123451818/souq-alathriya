"use client";

import { useActionState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/ar";
import { loginWithPassword, type LoginState } from "@/lib/auth/actions";
import { Button } from "@/components/ui";
import { Field, FormMessage, Input } from "@/components/ui/form";

export function LoginForm({ t, next, enabled }: { t: Dictionary["login"]; next: string; enabled: boolean }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginWithPassword, undefined);
  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="next" value={next} />
      <Field label={t.email} htmlFor="email">
        <Input id="email" name="email" type="email" dir="ltr" autoComplete="email" required disabled={!enabled} />
      </Field>
      <Field label={t.password} htmlFor="password">
        <Input id="password" name="password" type="password" dir="ltr" autoComplete="current-password" required minLength={6} disabled={!enabled} />
      </Field>
      {state?.error && <FormMessage tone="err">{state.error === "invalid" ? t.invalid : t.demoBody}</FormMessage>}
      <Button type="submit" disabled={pending || !enabled}>{t.submit}</Button>
    </form>
  );
}
