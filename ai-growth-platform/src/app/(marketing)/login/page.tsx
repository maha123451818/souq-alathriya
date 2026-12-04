import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDictionary } from "@/i18n/server";
import { Button, Card, DemoBadge } from "@/components/ui";
import { LoginForm } from "@/components/forms/login-form";
import { loginDemo } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { CardStack } from "@/components/skiper/card-stack";
import { Poster } from "@/components/marketing/poster";
import { ThreeUIVisual } from "@/components/visuals/threeui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.login.title} | ${t.common.brand}`, robots: { index: false } };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { t } = await getDictionary();
  const { next: rawNext } = await searchParams;
  const next = rawNext?.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/portal";
  const session = await getSession();
  if (session) redirect(session.user.role === "client" ? "/portal" : "/admin");
  const live = isSupabaseConfigured();
  const l = t.login;

  return (
    <section className="grid min-h-[calc(100svh-4.5rem)] bg-paper lg:grid-cols-[1fr_1.1fr]">
      <div className="relative isolate hidden flex-col items-center justify-center gap-12 overflow-hidden bg-night px-12 py-16 lg:flex">
        <ThreeUIVisual kind="stream" className="!absolute inset-0 -z-10 opacity-80" />
        <CardStack dark labels={t.home.posters.controls} label={t.home.posters.label} slides={t.home.posters.items.map((p, i) => <Poster key={p.title} item={p} i={i} brand={t.common.brand} />)} />
        <p className="max-w-md text-center font-[family-name:var(--font-display)] text-2xl font-bold leading-[1.5] text-white">{t.home.rules.items[1].body}</p>
      </div>
      <div className="grid place-items-center px-5 py-16">
      <div className="grid w-full max-w-md gap-5">
        <Card className="p-8 sm:p-10">
          <h1 className="text-3xl font-bold text-ink">{l.title}</h1>
          <p className="mt-2 text-ink-soft">{l.subtitle}</p>
          <div className="mt-8">
            <LoginForm t={l} next={next} enabled={live} />
          </div>
          <p className="mt-6 text-sm text-muted">
            <Link href="/audit" className="font-medium text-fuchsia-brand underline-offset-4 hover:underline">{l.noAccount}</Link>
          </p>
        </Card>
        {!live && (
          <Card className="p-6">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-ink">{l.demoTitle}</h2>
              <DemoBadge />
            </div>
            <p className="mt-1.5 text-sm text-ink-soft">{l.demoBody}</p>
            <form action={loginDemo} className="mt-4 grid gap-2 sm:grid-cols-2">
              <Button name="role" value="client" variant="primary">{l.demoClient}</Button>
              <Button name="role" value="admin" variant="secondary">{l.demoAdmin}</Button>
            </form>
          </Card>
        )}
      </div>
      </div>
    </section>
  );
}
