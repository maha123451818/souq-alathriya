import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui";
import { ThreeUIVisual } from "@/components/visuals/threeui";
import { cn } from "@/lib/utils";

export function Band({ children, className, id, tone = "white" }: { children: ReactNode; className?: string; id?: string; tone?: "white" | "mist" | "petal" | "night" }) {
  const bg = { white: "bg-paper", mist: "bg-white", petal: "bg-white", night: "bg-night text-white" }[tone];
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 sm:py-28", bg, className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

/** Inner-page hero: night band, start-aligned title, a quiet ThreeUI stream at the far edge. */
export function PageHero({ title, subtitle, children }: { eyebrow?: string; title: string; subtitle: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-night px-5 pb-16 pt-16 text-white sm:px-8 sm:pb-20 sm:pt-24">
      <ThreeUIVisual kind="stream" className="!absolute inset-y-0 end-0 -z-10 w-full opacity-45 sm:w-2/3" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-night via-night/85 to-night/20" />
      <div className="mx-auto max-w-7xl">
        <h1 className="max-w-3xl text-[2.3rem] font-bold leading-[1.25] sm:text-[3.4rem]">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/70">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, body, button, href = "/audit" }: { title: string; body: string; button: string; href?: string }) {
  return (
    <section className="bg-paper px-5 pb-24 pt-4 sm:px-8">
      <div className="relative isolate mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-night text-white md:grid-cols-[1.2fr_1fr]">
        <div className="px-7 py-14 sm:px-14 sm:py-16">
          <h2 className="max-w-lg text-3xl font-bold sm:text-[2.5rem] sm:leading-[1.3]">{title}</h2>
          <p className="mt-4 max-w-md text-lg text-white/70">{body}</p>
          <ButtonLink href={href} size="lg" className="mt-8">
            {button}
          </ButtonLink>
        </div>
        <div className="relative min-h-64 bg-black md:min-h-full">
          <ThreeUIVisual kind="globe" className="!absolute inset-0 !bg-black" />
          <div aria-hidden className="absolute inset-y-0 start-0 w-1/3 bg-gradient-to-l from-transparent to-night rtl:bg-gradient-to-r" />
        </div>
      </div>
    </section>
  );
}
