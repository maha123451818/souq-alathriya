export function Logo({ brand, sub, light }: { brand: string; sub?: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden>
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ec6aa8" />
            <stop offset="1" stopColor="#a50d56" />
          </linearGradient>
        </defs>
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="20" cy="11" rx="6" ry="9" fill="url(#logo-g)" opacity="0.85" transform={`rotate(${r} 20 20)`} />
        ))}
        <circle cx="20" cy="20" r="4.2" fill="#fff" />
        <circle cx="20" cy="20" r="2.4" fill="#f6c56a" />
      </svg>
      <span className="leading-none">
        <span className={`block text-xl font-bold ${light ? "text-white" : "text-ink"}`}>{brand}</span>
        {sub && <span className={`mt-1 block text-[11px] font-medium ${light ? "text-white/70" : "text-muted"}`} dir="ltr">{sub}</span>}
      </span>
    </span>
  );
}
