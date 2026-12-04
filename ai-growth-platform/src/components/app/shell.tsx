import Link from "next/link";
import type { ReactNode } from "react";
import { getDictionary } from "@/i18n/server";
import { logout } from "@/lib/auth/actions";
import type { Session } from "@/lib/auth/session";
import { Logo } from "@/components/marketing/logo";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { Icon } from "@/components/ui/icons";
import { ScrollNav, SideNav, type NavGroup } from "./nav-links";

/** Layout shared by the client portal and the admin area. */
export async function AppShell({ session, title, root, groups, children }: { session: Session; title: string; root: string; groups: NavGroup[]; children: ReactNode }) {
  const { t } = await getDictionary();
  const initials = session.user.name.trim().slice(0, 1);
  return (
    <div className="min-h-svh bg-mist/60">
      {session.mode === "demo" && (
        <div role="note" className="bg-amber-50 px-4 py-2 text-center text-sm font-medium text-amber-800">
          <span className="me-2 rounded-full border border-dashed border-amber-400 px-2 py-0.5 text-[11px] font-bold">{t.common.demo}</span>
          {t.common.demoBanner}
        </div>
      )}
      <div className="mx-auto flex max-w-[96rem]">
        <aside className="sticky top-0 hidden h-svh w-72 shrink-0 flex-col overflow-y-auto border-e border-line bg-white px-4 py-6 lg:flex">
          <Link href="/" className="mb-8 px-2">
            <Logo brand={t.common.brand} sub={title} />
          </Link>
          <SideNav groups={groups} root={root} label={title} />
          <div className="mt-auto pt-8">
            <div className="flex items-center gap-3 rounded-2xl bg-mist p-3">
              <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-fuchsia-brand to-blush font-bold text-white">{initials}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-ink">{session.user.name}</p>
                <p className="truncate text-xs text-muted" dir="ltr">{session.user.email}</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-line/70 bg-white/85 backdrop-blur-xl">
            <div className="flex h-16 items-center gap-3 px-5 sm:px-8">
              <Link href="/" className="lg:hidden">
                <Logo brand={t.common.brand} sub={title} />
              </Link>
              <p className="hidden text-lg font-semibold text-ink lg:block">{title}</p>
              <div className="ms-auto flex items-center gap-1">
                <LocaleSwitch code={t.common.switchLangCode} label={t.common.switchLang} />
                <form action={logout}>
                  <button className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink-soft transition hover:bg-petal hover:text-fuchsia-deep">
                    <Icon name="logout" className="size-4 rtl:-scale-x-100" />
                    <span className="hidden sm:inline">{t.nav.logout}</span>
                  </button>
                </form>
              </div>
            </div>
            <div className="px-5 pb-3 sm:px-8 lg:hidden">
              <ScrollNav groups={groups} root={root} label={title} />
            </div>
          </header>
          <main id="main" className="px-5 py-8 sm:px-8 lg:py-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
