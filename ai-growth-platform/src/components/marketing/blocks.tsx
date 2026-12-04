import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui";
import { cn } from "@/lib/utils";

export function Band({ children, className, id, tone = "white" }: { children: ReactNode; className?: string; id?: string; tone?: "white" | "mist" | "petal" | "night" }) {
  const bg = { white: "bg-paper", mist: "bg-white", petal: "bg-white", night: "bg-night text-white" }[tone];
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 sm:py-28", bg, className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

/** Inner-page hero: light paper, big start-aligned headline. */
export function PageHero({ title, subtitle, children }: { eyebrow?: string; title: string; subtitle: string; children?: ReactNode }) {
  return (
    <section className="bg-paper px-5 pt-14 sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-7xl border-b border-line pb-12 sm:pb-16">
        <h1 className="max-w-4xl text-[2.5rem] font-extrabold leading-[1.15] text-ink sm:text-[4.4rem]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, body, button, href = "/audit" }: { title: string; body: string; button: string; href?: string }) {
  return (
    <section className="bg-paper px-5 pb-24 pt-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-10 rounded-[2rem] bg-night px-7 py-14 text-white sm:px-14 sm:py-20">
        <div>
          <h2 className="max-w-2xl text-3xl font-extrabold sm:text-[3.2rem] sm:leading-[1.2]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/75">{body}</p>
        </div>
        <ButtonLink href={href} size="lg" variant="gold">
          {button}
        </ButtonLink>
      </div>
    </section>
  );
}
