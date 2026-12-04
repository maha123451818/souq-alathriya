import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { getSession } from "@/lib/auth/session";
import { ButtonLink } from "@/components/ui";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { MobileMenu } from "./mobile-menu";
import { Logo } from "./logo";

export async function SiteHeader() {
  const { t } = await getDictionary();
  const session = await getSession();
  const links = [
    { href: "/services", label: t.nav.services },
    { href: "/program", label: t.nav.program },
    { href: "/ads-studio", label: t.nav.studio },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/case-studies", label: t.nav.cases },
    { href: "/contact", label: t.nav.contact },
  ];
  const account = session
    ? { href: session.user.role === "client" ? "/portal" : "/admin", label: session.user.role === "client" ? t.nav.portal : t.nav.admin }
    : { href: "/login", label: t.nav.login };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="shrink-0" aria-label={t.nav.home}>
          <Logo brand={t.common.brand} sub={t.common.brandSub} light />
        </Link>
        <nav aria-label={t.nav.menu} className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-[15px] font-medium text-white/70 transition hover:bg-white/5 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ms-auto hidden items-center gap-2 lg:flex">
          <LocaleSwitch code={t.common.switchLangCode} label={t.common.switchLang} light />
          <Link href={account.href} className="rounded-lg px-3 py-2 text-[15px] font-medium text-white/80 hover:text-white">
            {account.label}
          </Link>
          <ButtonLink href="/audit" size="md">
            {t.nav.audit}
          </ButtonLink>
        </div>
        <MobileMenu
          links={[...links, account]}
          cta={{ href: "/audit", label: t.nav.audit }}
          labels={{ open: t.nav.menu, close: t.nav.close }}
          locale={{ code: t.common.switchLangCode, label: t.common.switchLang }}
        />
      </div>
    </header>
  );
}
