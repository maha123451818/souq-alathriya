import type { ReactNode } from "react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { FlowerField } from "@/components/visuals/flower-field";
import { cn } from "@/lib/utils";

export function Band({ children, className, id, tone = "white" }: { children: ReactNode; className?: string; id?: string; tone?: "white" | "mist" | "petal" }) {
  const bg = { white: "bg-white", mist: "bg-mist", petal: "bg-petal/60" }[tone];
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 sm:py-28", bg, className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

/** Page hero used by inner marketing pages: title + subtitle over drifting petals. */
export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-mist via-white to-white px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28">
      <FlowerField density={0.6} className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-80" />
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, body, button, href = "/audit" }: { title: string; body: string; button: string; href?: string }) {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-fuchsia-deep via-fuchsia-brand to-[#ec6aa8] px-6 py-16 text-center text-white sm:px-16">
        <FlowerField density={0.5} className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-screen" />
        <div className="relative">
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{body}</p>
          <ButtonLink href={href} variant="secondary" size="lg" className="mt-8 border-white text-fuchsia-deep">
            {button}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
