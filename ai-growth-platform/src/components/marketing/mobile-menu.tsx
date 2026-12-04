"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui";
import { LocaleSwitch } from "@/components/ui/locale-switch";

export function MobileMenu({
  links,
  cta,
  labels,
  locale,
}: {
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  labels: { open: string; close: string };
  locale: { code: string; label: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Close the menu after navigation (state adjustment during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="ms-auto lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-lg text-white hover:bg-white/10"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
        </svg>
      </button>
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-night px-5 pb-10 pt-4">
          <nav className="grid gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg border-b border-white/5 px-4 py-3.5 text-lg font-medium text-white hover:bg-white/5">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid gap-3">
            <Link href={cta.href} className={buttonClass("primary", "lg", "w-full")}>
              {cta.label}
            </Link>
            <LocaleSwitch code={locale.code} label={locale.label} className="justify-center" light />
          </div>
        </div>
      )}
    </div>
  );
}
