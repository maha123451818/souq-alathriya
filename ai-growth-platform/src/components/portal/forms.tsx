"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries/ar";
import { createProduct, decide, saveOrganization, uploadFile, type ActionState } from "@/lib/portal/actions";
import type { Organization } from "@/lib/types";
import { Button } from "@/components/ui";
import { Field, FormMessage, Input, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icons";

type Common = Dictionary["common"];
const errText = (common: Common, extra: Record<string, string>, code?: string) =>
  code ? (extra[code] ?? (common as Record<string, string>)[code] ?? common.errorBody) : undefined;

export function OrganizationForm({ org, t, common }: { org: Organization; t: Dictionary["portal"]["organization"]; common: Common }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveOrganization, undefined);
  const e = state?.errors ?? {};
  const err = (k: string) => errText(common, {}, e[k]);
  const echoed = state?.values;
  const f = (name: string, label: string, value: string | number | null, opts: { dir?: "ltr"; type?: string; required?: boolean } = {}) => (
    <Field label={label} htmlFor={name} error={err(name)} required={opts.required}>
      <Input id={name} name={name} defaultValue={echoed ? echoed[name] : (value ?? "")} dir={opts.dir} type={opts.type ?? "text"} aria-invalid={!!e[name]} />
    </Field>
  );
  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      {f("name", t.name, org.name, { required: true })}
      {f("industry", t.industry, org.industry)}
      {f("website", t.website, org.website_url, { dir: "ltr", type: "url" })}
      {f("whatsapp", t.whatsapp, org.whatsapp_number, { dir: "ltr", type: "tel" })}
      {f("instagram", t.instagram, org.instagram_url, { dir: "ltr" })}
      {f("tiktok", t.tiktok, org.tiktok_url, { dir: "ltr" })}
      {f("budget", t.budget, org.monthly_ad_budget_sar, { dir: "ltr", type: "number" })}
      <div className="flex items-end gap-3 sm:col-span-2">
        <Button disabled={pending}>{pending ? common.sending : common.save}</Button>
        {state?.ok && <FormMessage tone="ok">{common.saved}</FormMessage>}
      </div>
    </form>
  );
}

export function ProductForm({ t, common }: { t: Dictionary["portal"]["products"]; common: Common }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(createProduct, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  const e = state?.errors ?? {};
  const err = (k: string) => errText(common, {}, e[k]);
  const v = state?.values ?? {};
  return (
    <form ref={ref} action={action} noValidate className="grid gap-4">
      <Field label={t.name} htmlFor="name" error={err("name")} required>
        <Input id="name" name="name" defaultValue={v.name} aria-invalid={!!e.name} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.price} htmlFor="price" error={err("price")} required>
          <Input id="price" name="price" defaultValue={v.price} type="number" min={0} step="0.01" dir="ltr" aria-invalid={!!e.price} />
        </Field>
        <Field label={t.category} htmlFor="category" error={err("category")}>
          <Input id="category" name="category" defaultValue={v.category} />
        </Field>
      </div>
      <Field label={t.url} htmlFor="url" error={err("url")}>
        <Input id="url" name="url" defaultValue={v.url} type="url" dir="ltr" placeholder="https://" aria-invalid={!!e.url} />
      </Field>
      <Field label={t.description} htmlFor="description">
        <Textarea id="description" name="description" rows={3} defaultValue={v.description} />
      </Field>
      <Button disabled={pending} className="justify-self-start">
        <Icon name="plus" className="size-4" />
        {pending ? common.sending : t.add}
      </Button>
      {state?.ok && <FormMessage tone="ok">{t.added}</FormMessage>}
    </form>
  );
}

export function UploadForm({ t, common }: { t: Dictionary["portal"]["files"]; common: Common }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(uploadFile, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  const code = state?.errors?.file ?? state?.errors?._;
  return (
    <form ref={ref} action={action} className="grid gap-4">
      <label htmlFor="file" className="grid cursor-pointer place-items-center gap-2 rounded-(--radius-card) border-2 border-dashed border-blush bg-mist px-6 py-10 text-center transition hover:border-fuchsia-brand has-focus-visible:ring-4 has-focus-visible:ring-fuchsia-brand/20">
        <span className="grid size-12 place-items-center rounded-2xl bg-white text-fuchsia-brand shadow-(--shadow-card)">
          <Icon name="upload" />
        </span>
        <span className="font-medium text-ink">{t.drop}</span>
        <span className="text-sm text-muted">{t.limits}</span>
        <input id="file" name="file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only" required />
      </label>
      {code && <FormMessage tone="err">{errText(common, { tooLarge: t.tooLarge, badType: t.badType }, code)}</FormMessage>}
      {state?.ok && <FormMessage tone="ok">{t.uploaded}</FormMessage>}
      <Button disabled={pending} className="justify-self-start">{pending ? common.sending : t.upload}</Button>
    </form>
  );
}

export function DecisionForm({ id, t, common }: { id: string; t: Dictionary["portal"]["approvals"]; common: Common }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(decide, undefined);
  const e = state?.errors ?? {};
  const general = e._ === "ownerOnly" ? t.ownerOnly : e._ ? common.errorBody : undefined;
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="id" value={id} />
      <Field label={t.comment} htmlFor={`comment-${id}`} error={e.comment ? t.commentRequired : undefined}>
        <Textarea id={`comment-${id}`} name="comment" rows={2} defaultValue={state?.values?.comment} aria-invalid={!!e.comment} />
      </Field>
      {general && <FormMessage tone="err">{general}</FormMessage>}
      <div className="flex flex-wrap gap-2">
        <Button name="decision" value="approved" disabled={pending}>
          <Icon name="check" className="size-4" />
          {t.approve}
        </Button>
        <Button name="decision" value="changes_requested" variant="secondary" disabled={pending}>{t.requestChanges}</Button>
        <Button name="decision" value="rejected" variant="danger" disabled={pending}>{t.reject}</Button>
      </div>
    </form>
  );
}
