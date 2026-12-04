// A typographic ad poster drawn with type and colour only (no stock photos). Used in the hero card stack.
const looks = [
  { bg: "#0369a1", fg: "#ffffff", accent: "#7dd3fc" },
  { bg: "#0f172a", fg: "#ffffff", accent: "#7dd3fc" },
  { bg: "#7dd3fc", fg: "#0f172a", accent: "#0369a1" },
  { bg: "#334155", fg: "#ffffff", accent: "#bae6fd" },
  { bg: "#ffffff", fg: "#0369a1", accent: "#0f172a" },
];

export type PosterItem = { channel: string; title: string; line: string; price: string; cta: string };

export function Poster({ item, i, brand }: { item: PosterItem; i: number; brand: string }) {
  const l = looks[i % looks.length];
  return (
    <div className="flex h-full flex-col justify-between p-7" style={{ background: l.bg, color: l.fg }}>
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>{brand}</span>
        <span dir="ltr" className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: l.fg + "40" }}>
          {item.channel}
        </span>
      </div>
      <div>
        <p className="font-[family-name:var(--font-display)] text-[3.4rem] font-extrabold leading-[1.1]">{item.title}</p>
        <p className="mt-4 text-xl leading-relaxed opacity-85">{item.line}</p>
      </div>
      <div className="flex items-end justify-between gap-3">
        <span className="font-[family-name:var(--font-display)] text-2xl font-bold" style={{ color: l.accent }}>
          {item.price}
        </span>
        <span className="rounded-full px-4 py-2 text-sm font-bold" style={{ background: l.accent, color: l.bg }}>
          {item.cta}
        </span>
      </div>
    </div>
  );
}
