"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocale } from "@/i18n/actions";
import { cn } from "@/lib/utils";

export function LocaleSwitch({ code, label, className, light }: { code: string; label: string; className?: string; light?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      lang={code}
      disabled={pending}
      onClick={() =>
        start(async () => {
          await setLocale(code);
          router.refresh();
        })
      }
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition disabled:opacity-60",
        light ? "text-white/70 hover:bg-white/5 hover:text-white" : "text-ink-soft hover:bg-petal hover:text-fuchsia-brand",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
      </svg>
      {label}
    </button>
  );
}
