"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; label: string; icon: IconName; badge?: number };
export type NavGroup = { label?: string; items: NavItem[] };

function isActive(pathname: string, href: string, root: string) {
  return href === root ? pathname === root : pathname === href || pathname.startsWith(`${href}/`);
}

/** Vertical sidebar navigation (desktop). */
export function SideNav({ groups, root, label }: { groups: NavGroup[]; root: string; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="grid gap-6">
      {groups.map((g, i) => (
        <div key={g.label ?? i}>
          {g.label && <p className="mb-2 px-3 text-xs font-medium text-white/40">{g.label}</p>}
          <ul className="grid gap-0.5">
            {g.items.map((item) => {
              const active = isActive(pathname, item.href, root);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-10 items-center gap-3 rounded-lg px-3 text-[15px] font-medium transition",
                      active ? "bg-white/10 text-white shadow-[inset_2px_0_0_var(--color-saffron)] rtl:shadow-[inset_-2px_0_0_var(--color-saffron)]" : "text-white/65 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <Icon name={item.icon} className="size-[18px]" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge ? (
                      <span className={cn("min-w-5 rounded-full px-1.5 text-center text-xs font-bold", "bg-approval text-white")}>{item.badge}</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** Horizontal scrolling navigation (mobile/tablet). */
export function ScrollNav({ groups, root, label }: { groups: NavGroup[]; root: string; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8">
      <ul className="flex w-max gap-1.5 py-1">
        {groups.flatMap((g) => g.items).map((item) => {
          const active = isActive(pathname, item.href, root);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 text-sm font-medium",
                  active ? "border-night bg-night text-white" : "border-line bg-white text-ink-soft",
                )}
              >
                <Icon name={item.icon} className="size-4" />
                {item.label}
                {item.badge ? <span className="rounded-full bg-approval px-1.5 text-xs font-bold text-white">{item.badge}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
