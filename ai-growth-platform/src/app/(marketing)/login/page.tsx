import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDictionary } from "@/i18n/server";
import { Button, Card, DemoBadge } from "@/components/ui";
import { LoginForm } from "@/components/forms/login-form";
import { loginDemo } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { FlowerField } from "@/components/visuals/flower-field";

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
    <section className="relative isolate grid min-h-[calc(100svh-5rem)] place-items-center overflow-hidden bg-gradient-to-b from-mist to-white px-5 py-16">
      <FlowerField density={0.7} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <div className="grid w-full max-w-md gap-5">
        <Card className="glass p-8 sm:p-10">
          <h1 className="text-3xl font-bold text-ink">{l.title}</h1>
          <p className="mt-2 text-ink-soft">{l.subtitle}</p>
          <div className="mt-8">
            <LoginForm t={l} next={next} enabled={live} />
          </div>
          <p className="mt-6 text-sm text-muted">
            <Link href="/audit" className="font-medium text-fuchsia-deep underline-offset-4 hover:underline">{l.noAccount}</Link>
          </p>
        </Card>
        {!live && (
          <Card className="glass p-6">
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
    </section>
  );
}
