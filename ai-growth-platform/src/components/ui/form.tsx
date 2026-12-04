import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-stone-400 transition focus:border-fuchsia-brand focus:outline-none focus:ring-4 focus:ring-fuchsia-brand/10 aria-[invalid=true]:border-err aria-[invalid=true]:ring-err/10";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="ms-0.5 text-fuchsia-brand" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} className="text-sm text-err" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "min-h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-28 resize-y", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select className={cn(control, "min-h-12 appearance-none bg-[length:12px] bg-no-repeat", className)} {...props}>
      {children}
    </select>
  );
}

export function FormMessage({ tone, children }: { tone: "ok" | "err"; children: ReactNode }) {
  return (
    <p
      role={tone === "err" ? "alert" : "status"}
      className={cn(
        "rounded-2xl px-4 py-3 text-sm",
        tone === "ok" ? "bg-green-50 text-ok" : "bg-red-50 text-err",
      )}
    >
      {children}
    </p>
  );
}
