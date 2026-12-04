/** تطوير mark: three rising steps (development, one stage at a time) inside a green tile. */
export function Logo({ brand, sub, light }: { brand: string; sub?: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden>
        <rect width="40" height="40" rx="10" fill={light ? "#ffffff" : "#0369a1"} fillOpacity={light ? 0.08 : 1} stroke={light ? "#ffffff" : "none"} strokeOpacity="0.18" />
        <rect x="9" y="23" width="6" height="8" rx="1.5" fill="#7dd3fc" fillOpacity="0.55" />
        <rect x="17" y="17" width="6" height="14" rx="1.5" fill="#7dd3fc" fillOpacity="0.8" />
        <rect x="25" y="10" width="6" height="21" rx="1.5" fill="#7dd3fc" />
      </svg>
      <span className="leading-none">
        <span className={`block font-[family-name:var(--font-display)] text-[1.35rem] font-bold ${light ? "text-white" : "text-ink"}`}>{brand}</span>
        {sub && <span className={`mt-1 block text-[11px] font-medium ${light ? "text-white/55" : "text-muted"}`}>{sub}</span>}
      </span>
    </span>
  );
}
