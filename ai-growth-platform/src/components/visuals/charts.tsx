"use client";

import { useEffect, useId, useRef, useState } from "react";

/** Serializable formatting options (server components can't pass functions to client ones). */
export type ChartUnit = "number" | "percent" | "money";
function formatter(unit: ChartUnit = "number", locale = "ar") {
  const nf = new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US", unit === "money" ? { style: "currency", currency: "SAR", maximumFractionDigits: 0 } : { maximumFractionDigits: 1 });
  return (v: number) => (unit === "percent" ? `${nf.format(v)}%` : nf.format(v));
}

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function useWidth<T extends Element>(ref: React.RefObject<T | null>) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

/** Area chart drawn at real pixel width; the line draws itself when scrolled into view. */
export function AreaChart({
  series,
  height = 220,
  label,
  unit,
  locale,
  xLabels,
}: {
  series: { name: string; values: number[]; color: string }[];
  height?: number;
  label: string;
  unit?: ChartUnit;
  locale?: string;
  xLabels?: string[];
}) {
  const formatY = formatter(unit, locale);
  const { ref, inView } = useInView<HTMLDivElement>();
  const width = useWidth(ref);
  const gid = useId().replace(/:/g, "");
  const all = series.flatMap((s) => s.values);
  const max = Math.max(1, ...all) * 1.1;
  const n = Math.max(...series.map((s) => s.values.length));
  const pad = { t: 12, r: 8, b: 26, l: 8 };
  const W = Math.max(0, width), H = height;
  const x = (i: number) => pad.l + (i / Math.max(1, n - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const ticks = [0, 0.5, 1].map((f) => max * f);

  return (
    <div ref={ref} className="relative w-full" style={{ height }} role="img" aria-label={label} dir="ltr">
      {W > 0 && (
        <svg width={W} height={H} className="absolute inset-0 overflow-visible">
          <defs>
            {series.map((s, i) => (
              <linearGradient key={i} id={`${gid}-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={s.color} stopOpacity="0.28" />
                <stop offset="1" stopColor={s.color} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="#efe4ea" strokeDasharray="3 5" />
              {W > 420 && (
                <text x={W - pad.r} y={y(v) - 4} textAnchor="end" className="fill-muted text-[11px]">
                  {formatY(Math.round(v))}
                </text>
              )}
            </g>
          ))}
          {series.map((s, i) => {
            const pts = s.values.map((v, j) => [x(j), y(v)] as const);
            const d = pts.map(([px, py], j) => `${j ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
            const area = `${d} L${x(s.values.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
            return (
              <g key={s.name}>
                <path d={area} fill={`url(#${gid}-${i})`} style={{ opacity: inView ? 1 : 0, transition: "opacity 1.2s ease 0.4s" }} />
                <path
                  d={d}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={inView ? 0 : 1}
                  style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(.4,0,.2,1)" }}
                />
              </g>
            );
          })}
          {xLabels && W > 360 && (
            <>
              <text x={x(0)} y={H - 6} className="fill-muted text-[11px]">{xLabels[0]}</text>
              <text x={x(n - 1)} y={H - 6} textAnchor="end" className="fill-muted text-[11px]">{xLabels[xLabels.length - 1]}</text>
            </>
          )}
        </svg>
      )}
    </div>
  );
}

/** Horizontal bars as HTML rows (labels never collide). */
export function BarList({ items, unit, locale }: { items: { label: string; value: number; sub?: string }[]; unit?: ChartUnit; locale?: string }) {
  const format = formatter(unit, locale);
  const { ref, inView } = useInView<HTMLUListElement>();
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <ul ref={ref} className="grid gap-3.5">
      {items.map((item, i) => (
        <li key={item.label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-ink">{item.label}</span>
            <span className="tabular-nums text-muted">
              {format(item.value)}
              {item.sub && <span className="ms-2 text-xs">{item.sub}</span>}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-petal">
            <div
              className="h-full rounded-full bg-gradient-to-l from-fuchsia-brand to-[#f29cc4]"
              style={{ width: inView ? `${(item.value / max) * 100}%` : "0%", transition: `width 1.1s cubic-bezier(.2,.7,.2,1) ${i * 90}ms` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Funnel: each step's width is its share of the first step. */
export function Funnel({ steps, unit, locale }: { steps: { label: string; value: number }[]; unit?: ChartUnit; locale?: string }) {
  const format = formatter(unit, locale);
  const { ref, inView } = useInView<HTMLOListElement>();
  const first = Math.max(1, steps[0]?.value ?? 1);
  return (
    <ol ref={ref} className="grid gap-2">
      {steps.map((s, i) => {
        const pct = Math.max(8, (s.value / first) * 100);
        return (
          <li key={s.label} className="flex items-center gap-3">
            <div className="flex-1">
              <div
                className="flex h-11 items-center justify-between rounded-xl bg-gradient-to-l from-fuchsia-brand to-[#f29cc4] px-3 text-sm font-medium text-white"
                style={{ width: inView ? `${pct}%` : "8%", minWidth: "7.5rem", transition: `width 1s ease ${i * 120}ms` }}
              >
                <span className="truncate">{s.label}</span>
              </div>
            </div>
            <span className="w-20 shrink-0 text-end text-sm tabular-nums text-ink">{format(s.value)}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Small sparkline for stat cards. */
export function Sparkline({ values, color = "#d1166f" }: { values: number[]; color?: string }) {
  const max = Math.max(1, ...values), min = Math.min(...values);
  const pts = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * 100},${30 - ((v - min) / Math.max(1, max - min)) * 26 - 2}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-8 w-24" aria-hidden>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
