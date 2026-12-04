import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "gold";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-fuchsia-brand text-white hover:bg-fuchsia-deep",
  secondary: "bg-transparent text-night border-2 border-night hover:bg-night hover:text-white",
  ghost: "text-ink-soft hover:bg-petal hover:text-fuchsia-deep",
  gold: "bg-saffron text-night hover:bg-[#e0f2fe]",
  danger: "bg-white text-err border border-red-200 hover:bg-red-50",
};
const sizes: Record<Size, string> = {
  sm: "min-h-9 px-4 text-sm",
  md: "min-h-11 px-5 text-[15px]",
  lg: "min-h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition duration-200 hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 motion-reduce:hover:translate-y-0",
    variants[variant],
    sizes[size],
    extra,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-(--radius-card) border border-line bg-white p-6 shadow-(--shadow-card)", className)} {...props} />;
}

type Tone = "neutral" | "pink" | "ok" | "warn" | "err" | "info";
const tones: Record<Tone, string> = {
  neutral: "bg-stone-100 text-ink-soft",
  pink: "bg-petal text-fuchsia-deep",
  ok: "bg-green-50 text-ok",
  warn: "bg-amber-50 text-warn",
  err: "bg-red-50 text-err",
  info: "bg-sky-50 text-sky-700",
};

export function Badge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}

export function DemoBadge({ label = "Demo" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-amber-400 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-amber-700">
      {label}
    </span>
  );
}

/** Small context line. Rendered as plain text (no pill) and only where it adds information. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[15px] font-medium text-saffron-deep", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" ? "mx-auto text-center" : "")}>
      {/* eyebrow intentionally not rendered: the heading carries the section. */}
      <h2 className="text-[1.9rem] font-bold text-ink sm:text-[2.75rem] sm:leading-[1.25]" data-eyebrow={eyebrow ? "" : undefined}>{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1.5 max-w-2xl text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyState({ title, body, action, icon }: { title: string; body?: string; action?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-(--radius-card) border border-dashed border-blush/70 bg-mist px-6 py-14 text-center">
      <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-white text-fuchsia-brand shadow-(--shadow-card)" aria-hidden>
        {icon ?? (
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 21c-4-2.5-7-5.6-7-9.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 7 3.5c0 3.9-3 7-7 9.5Z" />
            <path d="M12 8V3m0 0c-1.5 0-3 1-3 2.5M12 3c1.5 0 3 1 3 2.5" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {body && <p className="mt-1.5 max-w-md text-muted">{body}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div role="alert" className="rounded-(--radius-card) border border-red-200 bg-red-50/60 px-6 py-10 text-center">
      <h3 className="text-lg font-semibold text-err">{title}</h3>
      {body && <p className="mt-1.5 text-ink-soft">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton rounded-xl", className)} aria-hidden />;
}

export function LoadingPage({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">{label}</span>
      <Skeleton className="mb-3 h-8 w-64" />
      <Skeleton className="mb-8 h-5 w-96 max-w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
      <Skeleton className="mt-6 h-72" />
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  demo,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  demo?: string;
}) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted">{label}</p>
        {icon && <span className="text-fuchsia-brand">{icon}</span>}
      </div>
      <p className="mt-2 text-3xl font-bold tabular-nums text-ink">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-sm text-muted">
        {hint}
        {demo && <DemoBadge label={demo} />}
      </div>
    </Card>
  );
}

export function Table({ head, children, empty }: { head: ReactNode[]; children: ReactNode; empty?: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-(--radius-card) border border-line bg-white">
      <table className="w-full min-w-[640px] text-start text-sm">
        <thead className="bg-mist text-xs text-muted">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-4 py-3 text-start font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
      {empty}
    </div>
  );
}

export function Td({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("px-4 py-3 align-middle text-ink-soft", className)} {...props} />;
}

export function Progress({ value, label }: { value: number; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-petal" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="h-full rounded-full bg-fuchsia-brand transition-[width] duration-700" style={{ width: `${v}%` }} />
    </div>
  );
}

/** Neutral inline notice used above content (e.g. "integration not connected"). */
export function FormMessageInline({ children }: { children: ReactNode }) {
  return (
    <p role="note" className="mb-6 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
      <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
      {children}
    </p>
  );
}
