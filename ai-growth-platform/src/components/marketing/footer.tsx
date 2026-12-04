import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { Logo } from "./logo";

export async function SiteFooter() {
  const { t } = await getDictionary();
  const cols = [
    {
      title: t.footer.company,
      links: [
        { href: "/services", label: t.nav.services },
        { href: "/program", label: t.nav.program },
        { href: "/ads-studio", label: t.nav.studio },
        { href: "/case-studies", label: t.nav.cases },
      ],
    },
    {
      title: t.footer.product,
      links: [
        { href: "/pricing", label: t.nav.pricing },
        { href: "/audit", label: t.nav.audit },
        { href: "/login", label: t.nav.login },
        { href: "/contact", label: t.nav.contact },
      ],
    },
  ];
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo brand={t.common.brand} sub={t.common.brandSub} light />
          <p className="mt-5 max-w-sm text-white/60">{t.footer.about}</p>
          <p className="mt-4 flex max-w-sm items-start gap-2 text-sm text-white/75">
            <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-saffron" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            {t.footer.principles}
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="mb-3 font-sans text-sm font-semibold text-white/45">{c.title}</h2>
            <ul className="grid gap-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 hover:text-saffron">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl border-t border-white/10 px-5 py-5 text-sm text-white/45 sm:px-8">
        © {new Date().getFullYear()} {t.common.brand}. {t.footer.rights}
        <span className="ms-3">
          {t.footer.credit}{" "}
          <a href="https://skiper-ui.com" className="underline underline-offset-4 hover:text-saffron" rel="noopener">
            Skiper UI
          </a>
        </span>
      </div>
    </footer>
  );
}
