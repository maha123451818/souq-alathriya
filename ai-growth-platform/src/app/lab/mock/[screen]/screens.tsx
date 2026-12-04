"use client";
// Design mockups (Dark/ThreeUI direction). Preview at /lab/mock/<home|services|pricing|ads|login|portal|admin|mobile>.
/* eslint-disable */
import dynamic from "next/dynamic";
import "@designcodeio/threeui/style.css";
import type { ReactNode } from "react";

const Stream: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/StreamConvergenceBackground").then((m: any) => m.StreamConvergenceBackground), { ssr: false, loading: () => null });
const Constellation: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/ConstellationField").then((m: any) => m.ConstellationField), { ssr: false, loading: () => null });
const Orbital: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/OrbitalSphereBackground").then((m: any) => m.OrbitalSphereBackground), { ssr: false, loading: () => null });
const Warp: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/WarpFieldBackground").then((m: any) => m.WarpFieldBackground), { ssr: false, loading: () => null });
const Arc: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/PredictiveArcCanvas").then((m: any) => m.PredictiveArcCanvas), { ssr: false, loading: () => null });
const LiquidBtn: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/LiquidMetalButton").then((m: any) => m.LiquidMetalButton), { ssr: false, loading: () => null });
const Globe: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/GlobeCollection").then((m: any) => m.GlobeCollection), { ssr: false, loading: () => null });
const Liquid: React.ComponentType<any> = dynamic(() => import("@designcodeio/threeui/components/LiquidFormBackground").then((m: any) => m.LiquidFormBackground), { ssr: false, loading: () => null });

/* ---------- tokens ---------- */
const glass = "border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl";
const Fill = ({ children }: { children: ReactNode }) => <div className="absolute inset-0 [&>*]:!h-full [&>*]:!w-full">{children}</div>;

function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4d8d" />
          <stop offset="1" stopColor="#7c5cff" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#0d0d12" stroke="url(#mk)" strokeWidth="1.5" />
      <path d="M11 27 L17 19 L22 23 L29 12" fill="none" stroke="url(#mk)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29" cy="12" r="2.6" fill="#ff4d8d" />
    </svg>
  );
}
function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Mark />
      <div className="leading-tight">
        <div className="text-[19px] font-bold tracking-tight text-white">نموّ</div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-white/40" dir="ltr">Growth OS</div>
      </div>
    </div>
  );
}
function Btn({ children, kind = "primary", className = "" }: { children: ReactNode; kind?: "primary" | "ghost"; className?: string }) {
  return kind === "primary" ? (
    <span className={`relative inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-[15px] font-semibold text-[#0a0a0f] shadow-[0_0_0_1px_rgba(255,255,255,.2),0_10px_40px_-10px_rgba(255,77,141,.6)] ${className}`}>{children}</span>
  ) : (
    <span className={`inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 text-[15px] font-medium text-white ${className}`}>{children}</span>
  );
}
const Arrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="-scale-x-100"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
function Demo() {
  return <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300" dir="ltr">DEMO</span>;
}
function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-white/70">
      <span className="size-1.5 rounded-full bg-[#ff4d8d] shadow-[0_0_10px_#ff4d8d]" />
      {children}
    </div>
  );
}
const grad = "bg-gradient-to-l from-[#ff6aa2] via-[#e879f9] to-[#8b7cff] bg-clip-text text-transparent";

function Nav() {
  return (
    <header className="relative z-20 mx-auto flex h-20 max-w-[1280px] items-center justify-between px-8">
      <Logo />
      <nav className="flex items-center gap-8 text-[14px] text-white/65">
        {["الخدمات", "برنامج 30 يوماً", "استوديو الإعلانات", "الباقات", "دراسات الحالة"].map((l, i) => (
          <span key={l} className={i === 0 ? "text-white" : ""}>{l}</span>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <span className="text-[14px] text-white/60" dir="ltr">EN</span>
        <span className="h-4 w-px bg-white/15" />
        <span className="text-[14px] text-white/80">دخول العملاء</span>
        <Btn className="!h-10 !px-4 !text-[14px]">احجز تحليلاً مجانياً</Btn>
      </div>
    </header>
  );
}

/* ---------- small charts (static SVG, mock) ---------- */
function Area({ w = 640, h = 220, a = [12, 18, 15, 24, 22, 31, 29, 38, 35, 46, 44, 58], b = [8, 10, 11, 13, 12, 17, 16, 19, 21, 24, 23, 29] }) {
  const max = Math.max(...a) * 1.15;
  const pts = (s: number[]) => s.map((v, i) => [(i / (s.length - 1)) * w, h - (v / max) * (h - 10)] as const);
  const line = (s: number[]) => pts(s).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff4d8d" stopOpacity=".35" /><stop offset="1" stopColor="#ff4d8d" stopOpacity="0" /></linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,.06)" />)}
      <path d={`${line(a)} L${w},${h} L0,${h} Z`} fill="url(#ga)" />
      <path d={line(a)} fill="none" stroke="#ff4d8d" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      <path d={line(b)} fill="none" stroke="#8b7cff" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
      {(() => { const [x, y] = pts(a)[a.length - 1]; return <><circle cx={x - 2} cy={y} r="5" fill="#ff4d8d" /><circle cx={x - 2} cy={y} r="11" fill="#ff4d8d" opacity=".2" /></>; })()}
    </svg>
  );
}
function Spark({ v = [3, 5, 4, 6, 5, 8, 7, 9], c = "#ff4d8d" }) {
  const max = Math.max(...v), min = Math.min(...v);
  const d = v.map((x, i) => `${(i / (v.length - 1)) * 100},${28 - ((x - min) / (max - min || 1)) * 24}`).join(" ");
  return <svg viewBox="0 0 100 30" className="h-8 w-24" preserveAspectRatio="none"><polyline points={d} fill="none" stroke={c} strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>;
}

/* ================= SCREENS ================= */

function Home() {
  return (
    <div className="bg-[#050507] text-white">
      {/* HERO */}
      <section className="relative h-[820px] overflow-hidden">
        <Fill><Stream hue={-18} saturation={1.05} brightness={0.95} speed={0.6} /></Fill>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(5,5,7,.92)_0%,rgba(5,5,7,.72)_40%,rgba(5,5,7,.15)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050507] to-transparent" />
        <Nav />
        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-[1.1fr_.9fr] items-center gap-10 px-8 pt-16">
          <div>
            <Eyebrow>نظام تشغيل المبيعات بالذكاء الاصطناعي · للمتاجر في السعودية والخليج</Eyebrow>
            <h1 className="text-[68px] font-bold leading-[1.08] tracking-tight">
              حوّل متابعيك
              <br />
              إلى <span className={grad}>مبيعات متكررة</span>
            </h1>
            <p className="mt-7 max-w-[560px] text-[19px] leading-[1.8] text-white/65">
              خطة 30 يوماً تجمع تحليل المتجر، العروض، الإعلانات، ومتابعة العملاء في نظام واحد. الذكاء الاصطناعي يجهّز، وفريقنا يراجع، وأنت توافق قبل نشر أي شيء.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <Btn>ابدأ بتحليل متجرك <Arrow /></Btn>
              <Btn kind="ghost">شاهد كيف يعمل</Btn>
            </div>
            <div className="mt-14 flex items-center gap-7 text-[13px] text-white/40" dir="ltr">
              {["Instagram", "TikTok", "Snapchat", "WhatsApp", "Meta Ads", "Salla", "Zid"].map((p) => <span key={p} className="font-medium tracking-wide">{p}</span>)}
            </div>
          </div>
          {/* engine card */}
          <div className={`${glass} relative rounded-2xl p-6 shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)]`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[13px] text-white/60"><span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> محرك النمو</div>
              <Demo />
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <div className="text-[13px] text-white/50">إيراد الحملات · 30 يوماً</div>
                <div className="mt-1 text-[40px] font-bold tabular-nums" dir="ltr">SAR 184,320</div>
              </div>
              <div className="rounded-lg bg-emerald-400/10 px-2 py-1 text-[13px] font-semibold text-emerald-300" dir="ltr">+38.4%</div>
            </div>
            <div className="mt-4 h-[150px]"><Area w={460} h={150} /></div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[["ROAS", "4.2x"], ["سلات مسترجعة", "312"], ["تحويل", "3.1%"]].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/[0.06] bg-black/30 p-3">
                  <div className="text-[12px] text-white/45">{k}</div>
                  <div className="mt-1 text-[20px] font-semibold tabular-nums" dir="ltr">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#ff4d8d]/25 bg-[#ff4d8d]/[0.07] px-4 py-3 text-[14px]">
              <span>3 إعلانات جاهزة بانتظار موافقتك</span>
              <span className="text-[#ff8ab5]">مراجعة ←</span>
            </div>
          </div>
        </div>
      </section>

      {/* LOOPS */}
      <section className="relative mx-auto max-w-[1280px] px-8 py-24">
        <div className="grid grid-cols-[.9fr_1.1fr] items-center gap-14">
          <div className="relative h-[520px] overflow-hidden rounded-3xl border border-white/[0.08] bg-black">
            <Fill><Constellation /></Fill>
            <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-xl border border-white/10 bg-black/60 px-4 py-3 text-[13px] backdrop-blur-md">
              <span className="text-white/60">30 مهارة ذكاء اصطناعي تعمل معاً</span>
              <span className="text-white" dir="ltr">n8n · Supabase</span>
            </div>
          </div>
          <div>
            <Eyebrow>كيف يعمل</Eyebrow>
            <h2 className="text-[46px] font-bold leading-[1.15] tracking-tight">أربع حلقات تعمل معاً<br /><span className="text-white/45">كل يوم، على بياناتك الحقيقية</span></h2>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                ["نفهم", "تحليل المتجر والمنتجات والمنافسين والجمهور، وتحديد أين تضيع المبيعات."],
                ["نعرض", "عروض ورسائل لكل شريحة، وصفحات منتجات مجهزة للتحويل."],
                ["نجذب", "إعلانات ومحتوى يُنتج بالذكاء الاصطناعي، ولا يُنشر إلا بموافقتك."],
                ["نتابع", "متابعة العملاء المحتملين والسلات المتروكة حتى إتمام البيع."],
              ].map(([t, d], i) => (
                <div key={t} className={`${glass} rounded-2xl p-6`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[20px] font-semibold">{t}</span>
                    <span className="font-mono text-[12px] text-white/30" dir="ltr">0{i + 1}</span>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.8] text-white/55">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-8 pb-24">
        <div className="relative h-[380px] overflow-hidden rounded-3xl border border-white/[0.08]">
          <div className="absolute inset-y-0 start-auto end-0 w-[60%] bg-black"><Fill><Globe /></Fill></div>
          <div className="absolute inset-0 bg-gradient-to-l from-[#050507] via-[#050507]/85 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-center px-14">
            <h3 className="max-w-[560px] text-[42px] font-bold leading-[1.2]">ابدأ بتحليل مجاني لمتجرك خلال 48 ساعة</h3>
            <p className="mt-4 max-w-[480px] text-[17px] text-white/60">نراجع متجرك وحساباتك ونرسل لك أهم 5 فرص نمو، بدون أي التزام.</p>
            <div className="mt-8"><Btn>اطلب التحليل <Arrow /></Btn></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Services() {
  const items = [
    ["تحليل المتجر", "تدقيق شامل للمتجر وتجربة الشراء وسرعة الصفحات ومسار الدفع.", "M4 4h16v16H4z M4 9h16"],
    ["الاستراتيجية", "خطة نمو مبنية على بيانات متجرك وأهدافك وميزانيتك الفعلية.", "M4 18 L10 12 L14 15 L20 6"],
    ["الإعلانات", "إنتاج إعلانات Instagram وTikTok وSnapchat واختبارها.", "M5 5h14v10H5z M9 19h6"],
    ["المحتوى", "تقويم محتوى أسبوعي وفيديوهات قصيرة ونصوص بيعية.", "M6 4h12v16H6z M9 8h6 M9 12h6"],
    ["واتساب والمتابعة", "رسائل متابعة واسترجاع سلات — فقط لمن وافق على التواصل.", "M4 12a8 8 0 1 1 3 6l-3 1 1-3"],
    ["التقارير", "تقرير أسبوعي واضح: ماذا أنفقنا، ماذا بعنا، وماذا نغيّر.", "M5 20V10 M12 20V4 M19 20v-7"],
  ];
  return (
    <div className="relative min-h-[900px] overflow-hidden bg-[#050507] text-white">
      <div className="absolute inset-0 opacity-70"><Fill><Constellation /></Fill></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/70 via-[#050507]/90 to-[#050507]" />
      <Nav />
      <div className="relative z-10 mx-auto max-w-[1280px] px-8 pt-14">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow>الخدمات</Eyebrow>
            <h1 className="text-[56px] font-bold leading-[1.1] tracking-tight">كل ما يحتاجه متجرك<br /><span className={grad}>لينمو</span> في مكان واحد</h1>
          </div>
          <p className="max-w-[420px] text-[17px] leading-[1.8] text-white/55">ست خدمات متكاملة يديرها فريق متخصص ويدعمها محرك من 30 مهارة ذكاء اصطناعي.</p>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-5">
          {items.map(([t, d, p], i) => (
            <div key={t} className={`${glass} group relative overflow-hidden rounded-2xl p-7 ${i === 2 ? "border-[#ff4d8d]/30 bg-[#ff4d8d]/[0.05]" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={i === 2 ? "#ff6aa2" : "white"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={p} /></svg>
                </span>
                <span className="font-mono text-[12px] text-white/25" dir="ltr">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-[22px] font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-[1.8] text-white/55">{d}</p>
              <div className="mt-6 flex items-center gap-2 text-[14px] text-white/70">التفاصيل <Arrow /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Pricing() {
  const plans = [
    { n: "البداية", p: "2,900", d: "لمتجر يبدأ الإعلان", f: ["تحليل المتجر", "خطة 30 يوماً", "8 إعلانات شهرياً", "منصتان", "تقرير أسبوعي"] },
    { n: "النمو", p: "6,900", d: "الأكثر اختياراً", f: ["كل ما في البداية", "20 إعلاناً وفيديو قصير", "4 منصات", "متابعة واتساب", "استرجاع السلات", "اختبارات A/B"], hot: true },
    { n: "المتقدمة", p: "حسب الطلب", d: "للعلامات الكبيرة", f: ["كل ما في النمو", "تكاملات مخصصة", "مدير حساب", "تحليلات متقدمة", "إعادة استهداف آلية"] },
  ];
  return (
    <div className="relative min-h-[900px] overflow-hidden bg-[#050507] text-white">
      <div className="absolute inset-x-0 top-0 h-[520px] opacity-80"><Fill><Warp /></Fill></div>
      <div className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#050507]/40 via-[#050507]/80 to-[#050507]" />
      <Nav />
      <div className="relative z-10 mx-auto max-w-[1180px] px-8 pt-10 text-center">
        <Eyebrow>الباقات</Eyebrow>
        <h1 className="text-[54px] font-bold leading-[1.1] tracking-tight">باقات واضحة، <span className={grad}>بلا مفاجآت</span></h1>
        <p className="mx-auto mt-4 max-w-[560px] text-[17px] text-white/55">الأسعار شهرية بالريال السعودي، ولا تشمل ميزانية الإعلانات التي تُدفع للمنصات مباشرة.</p>
        <div className="mt-14 grid grid-cols-3 items-stretch gap-5 text-start">
          {plans.map((pl) => (
            <div key={pl.n} className={`relative rounded-2xl p-[1px] ${pl.hot ? "bg-gradient-to-b from-[#ff4d8d] via-[#a78bfa]/60 to-white/10" : "bg-white/[0.08]"}`}>
              <div className={`h-full rounded-2xl p-8 ${pl.hot ? "bg-[#0c0a10]" : "bg-[#09090c]"}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-[20px] font-semibold">{pl.n}</h3>
                  {pl.hot && <span className="rounded-md bg-[#ff4d8d]/15 px-2 py-1 text-[12px] font-semibold text-[#ff8ab5]">الأكثر اختياراً</span>}
                </div>
                <p className="mt-1 text-[14px] text-white/45">{pl.d}</p>
                <div className="mt-7 flex items-baseline gap-2">
                  <span className="text-[44px] font-bold tabular-nums">{pl.p}</span>
                  {pl.p !== "حسب الطلب" && <span className="text-[14px] text-white/45">ر.س / شهر</span>}
                </div>
                <div className={`mt-7 flex h-12 items-center justify-center rounded-xl text-[15px] font-semibold ${pl.hot ? "bg-white text-black" : "border border-white/15 text-white"}`}>{pl.p === "حسب الطلب" ? "تواصل معنا" : "ابدأ الآن"}</div>
                <ul className="mt-8 grid gap-3.5 text-[15px] text-white/70">
                  {pl.f.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={pl.hot ? "#ff6aa2" : "rgba(255,255,255,.5)"} strokeWidth="2.4"><path d="M5 12l5 5L20 7" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Login() {
  return (
    <div className="grid h-[900px] grid-cols-2 bg-[#050507] text-white">
      <div className="flex flex-col justify-between p-14">
        <Logo />
        <div className="mx-auto w-full max-w-[420px]">
          <h1 className="text-[36px] font-bold">مرحباً بعودتك</h1>
          <p className="mt-2 text-[16px] text-white/50">ادخل إلى لوحة متجرك لمتابعة خطتك ونتائجك.</p>
          <div className="mt-10 grid gap-5">
            {[["البريد الإلكتروني", "name@store.sa"], ["كلمة المرور", "••••••••••"]].map(([l, v]) => (
              <label key={l} className="grid gap-2 text-[14px] text-white/70">
                {l}
                <span className="flex h-12 items-center rounded-xl border border-white/10 bg-white/[0.03] px-4 text-[15px] text-white/40" dir="ltr">{v}</span>
              </label>
            ))}
            <div className="flex items-center justify-between text-[14px]">
              <span className="flex items-center gap-2 text-white/60"><span className="size-4 rounded border border-white/25" /> تذكرني</span>
              <span className="text-[#ff8ab5]">نسيت كلمة المرور؟</span>
            </div>
            <span className="flex h-12 items-center justify-center rounded-xl bg-white text-[15px] font-semibold text-black">تسجيل الدخول</span>
            <div className="flex items-center gap-3 text-[12px] text-white/30"><span className="h-px flex-1 bg-white/10" /> أو جرّب المنصة <span className="h-px flex-1 bg-white/10" /></div>
            <div className="grid grid-cols-2 gap-3">
              <span className="flex h-11 items-center justify-center rounded-xl border border-white/10 text-[14px]">دخول تجريبي · عميل</span>
              <span className="flex h-11 items-center justify-center rounded-xl border border-white/10 text-[14px]">دخول تجريبي · إدارة</span>
            </div>
          </div>
        </div>
        <p className="text-[12px] text-white/30">بياناتك محمية ومعزولة لكل متجر. لا نشارك أي معلومة دون إذنك.</p>
      </div>
      <div className="relative m-4 overflow-hidden rounded-3xl border border-white/[0.08]">
        <Fill><Stream hue={-18} speed={0.6} /></Fill>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent" />
        <div className="absolute inset-x-10 bottom-10">
          <div className="text-[30px] font-bold leading-[1.3]">قرارات أسرع،<br />مبنية على بياناتك الحقيقية.</div>
          <div className="mt-4 text-[15px] text-white/55">لا أرقام مختلقة. كل نتيجة لها مصدر.</div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ items, active, title, plan = true }: { items: [string, string, number?][]; active: number; title: string; plan?: boolean }) {
  return (
    <aside className="flex w-[260px] shrink-0 flex-col border-l border-white/[0.06] bg-[#08080b] p-5">
      <Logo />
      <div className="mt-2 text-[12px] text-white/35">{title}</div>
      <nav className="mt-8 grid gap-1">
        {items.map(([l, ic, badge], i) => (
          <div key={l} className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] ${i === active ? "bg-white/[0.07] text-white" : "text-white/55"}`}>
            <span className="flex items-center gap-3">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={ic} /></svg>
              {l}
            </span>
            {badge ? <span className="rounded-md bg-[#ff4d8d] px-1.5 text-[11px] font-bold text-white">{badge}</span> : null}
            {i === active && !badge ? <span className="size-1.5 rounded-full bg-[#ff4d8d]" /> : null}
          </div>
        ))}
      </nav>
      {plan ? <div className={`${glass} mt-auto rounded-xl p-4`}>
        <div className="flex items-center justify-between text-[13px]"><span className="text-white/60">خطة 30 يوماً</span><span dir="ltr">14/30</span></div>
        <div className="mt-3 h-1.5 rounded-full bg-white/10"><div className="h-full w-[46%] rounded-full bg-gradient-to-l from-[#ff4d8d] to-[#8b7cff]" /></div>
        <div className="mt-3 text-[12px] text-white/40">المرحلة: الإنتاج والإطلاق</div>
      </div> : <div className={`${glass} mt-auto rounded-xl p-4 text-[13px]`}><div className="text-white/60">المستخدم</div><div className="mt-1 font-medium">سارة · مديرة النظام</div></div>}
    </aside>
  );
}
function TopBar({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] px-8 py-5">
      <div>
        <div className="text-[22px] font-semibold">{title}</div>
        <div className="text-[13px] text-white/45">{sub}</div>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-[260px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-[13px] text-white/35">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>بحث…
        </span>
        <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-[12px] text-amber-300">وضع تجريبي · بيانات غير حقيقية</span>
        <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#ff4d8d] to-[#7c5cff] text-[14px] font-bold">ن</span>
      </div>
    </div>
  );
}

const portalNav: [string, string, number?][] = [
  ["نظرة عامة", "M3 11l9-7 9 7v9H3z"], ["المتجر والمنتجات", "M4 7h16l-1 13H5z M8 7a4 4 0 0 1 8 0"], ["الاستراتيجية", "M4 18 L10 12 L14 15 L20 6"],
  ["خطة 30 يوماً", "M4 5h16v15H4z M4 10h16"], ["المهام", "M5 7h14 M5 12h14 M5 17h9"], ["الإعلانات والمحتوى", "M4 6h16v10H4z M9 20h6"],
  ["الموافقات", "M5 12l5 5L20 7", 3], ["الحملات", "M4 10v4h4l6 5V5L8 10z"], ["التحليلات", "M5 20V10 M12 20V4 M19 20v-7"], ["التقارير", "M6 3h9l4 4v14H6z"], ["السجل", "M12 7v5l3 2 M3 12a9 9 0 1 0 3-6.7"],
];

function Portal() {
  return (
    <div className="flex h-[900px] overflow-hidden bg-[#050507] text-white">
      <Sidebar items={portalNav} active={0} title="لوحة العميل · متجر الورد الطائفي" />
      <main className="flex-1 overflow-hidden">
        <TopBar title="صباح الخير، نورة" sub="الأحد 14 ديسمبر · اليوم 14 من 30" />
        <div className="grid gap-5 p-8">
          {/* hero strip */}
          <div className="relative h-[150px] overflow-hidden rounded-2xl border border-white/[0.08]">
            <Fill><Arc /></Fill>
            <div className="absolute inset-0 bg-gradient-to-l from-[#050507]/95 via-[#050507]/60 to-transparent" />
            <div className="relative z-10 flex h-full items-center justify-between px-8">
              <div>
                <div className="text-[13px] text-white/55">الخطوة التالية</div>
                <div className="mt-1 text-[24px] font-semibold">3 إعلانات جاهزة لموافقتك قبل إطلاق حملة نهاية الأسبوع</div>
              </div>
              <Btn>راجع الآن <Arrow /></Btn>
            </div>
          </div>
          {/* KPIs */}
          <div className="grid grid-cols-4 gap-5">
            {[["الإيراد", "SAR 48,210", "+12.4%", [3, 4, 4, 6, 5, 7, 8, 9]], ["الطلبات", "329", "+8.1%", [4, 5, 4, 6, 7, 6, 8, 8]], ["العملاء المحتملون", "1,161", "+21%", [2, 3, 5, 4, 6, 7, 7, 9]], ["ROAS", "3.8x", "+0.4", [5, 4, 5, 6, 6, 7, 7, 8]]].map(([k, v, d, s]: any) => (
              <div key={k} className={`${glass} rounded-2xl p-5`}>
                <div className="flex items-center justify-between text-[13px] text-white/50">{k}<Demo /></div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <div className="whitespace-nowrap text-[26px] font-bold tabular-nums" dir="ltr">{v}</div>
                    <div className="mt-1 text-[12px] font-semibold text-emerald-300" dir="ltr">{d}</div>
                  </div>
                  <Spark v={s} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1.6fr_1fr] gap-5">
            <div className={`${glass} rounded-2xl p-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[16px] font-semibold">الإيراد مقابل الإنفاق الإعلاني</div>
                  <div className="text-[12px] text-white/40">آخر 12 أسبوعاً</div>
                </div>
                <div className="flex gap-4 text-[12px] text-white/55">
                  <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-[#ff4d8d]" />الإيراد</span>
                  <span className="flex items-center gap-2"><span className="h-0.5 w-4 border-t-2 border-dashed border-[#8b7cff]" />الإنفاق</span>
                </div>
              </div>
              <div className="mt-4 h-[250px]"><Area w={700} h={250} /></div>
            </div>
            <div className={`${glass} rounded-2xl p-6`}>
              <div className="flex items-center justify-between"><div className="text-[16px] font-semibold">بانتظار موافقتك</div><span className="text-[13px] text-[#ff8ab5]">عرض الكل</span></div>
              <div className="mt-4 grid gap-3">
                {[["فيديو TikTok", "مجموعة الورد الطائفي", "#ff4d8d"], ["صورة Instagram", "مجموعة الهدايا", "#e879f9"], ["رسالة واتساب", "تذكير السلة المتروكة", "#34d399"]].map(([t, d, c]) => (
                  <div key={t} className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-black/30 p-3.5">
                    <span className="size-11 shrink-0 rounded-lg" style={{ background: `linear-gradient(135deg, ${c}55, #111)` }} />
                    <div className="flex-1"><div className="text-[14px] font-medium">{t}</div><div className="text-[12px] text-white/45">{d}</div></div>
                    <span className="rounded-lg border border-white/10 px-3 py-1.5 text-[12px]">مراجعة</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-white/[0.06] p-3 text-[12px] leading-[1.7] text-white/45">لا يُنشر أي إعلان ولا تُرسل أي رسالة قبل موافقتك الصريحة.</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const adminNav: [string, string, number?][] = [
  ["لوحة التحكم", "M3 11l9-7 9 7v9H3z"], ["طلبات التحليل", "M4 4h16v16H4z M8 9h8", 4], ["العملاء", "M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21a6 6 0 0 1 12 0"],
  ["المشاريع", "M4 7h16v12H4z M9 7V4h6v3"], ["مراجعة المخرجات", "M5 12l5 5L20 7", 6], ["تدفقات n8n", "M5 6h5v5H5z M14 13h5v5h-5z M10 8h4v7"],
  ["مكتبة المهارات", "M12 3l8 4.5v9L12 21l-8-4.5v-9z"], ["الباقات", "M4 7h16v12H4z"], ["الفريق", "M17 11a3 3 0 1 0 0-6 M7 11a4 4 0 1 0 0-8"], ["النظام", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
];

function Admin() {
  const runs = [
    ["store-auditor", "متجر الورد الطائفي", "نجح", "12.4s", "emerald"],
    ["ad-copywriter", "عطور لمسة", "بانتظار المراجعة", "8.1s", "amber"],
    ["offer-designer", "بن الشمال", "نجح", "6.7s", "emerald"],
    ["weekly-reporter", "متجر الورد الطائفي", "فشل · بيانات ناقصة", "2.0s", "rose"],
    ["audience-mapper", "دار الأزياء", "يعمل", "—", "sky"],
  ];
  const tone: Record<string, string> = { emerald: "text-emerald-300 bg-emerald-400/10", amber: "text-amber-300 bg-amber-400/10", rose: "text-rose-300 bg-rose-400/10", sky: "text-sky-300 bg-sky-400/10" };
  return (
    <div className="flex h-[900px] overflow-hidden bg-[#050507] text-white">
      <Sidebar items={adminNav} active={0} title="لوحة الإدارة" plan={false} />
      <main className="flex-1 overflow-hidden">
        <TopBar title="لوحة التحكم" sub="12 عميلاً نشطاً · 30 مهارة مفعّلة" />
        <div className="grid gap-5 p-8">
          <div className="grid grid-cols-4 gap-5">
            {[["تشغيلات اليوم", "148"], ["نسبة النجاح", "96.6%"], ["بانتظار المراجعة", "6"], ["طلبات تحليل جديدة", "4"]].map(([k, v]) => (
              <div key={k} className={`${glass} rounded-2xl p-5`}>
                <div className="flex items-center justify-between text-[13px] text-white/50">{k}<Demo /></div>
                <div className="mt-3 text-[30px] font-bold tabular-nums" dir="ltr">{v}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1.6fr_1fr] gap-5">
            <div className={`${glass} overflow-hidden rounded-2xl`}>
              <div className="flex items-center justify-between px-6 py-4"><div className="text-[16px] font-semibold">آخر تشغيلات المهارات</div><span className="text-[13px] text-white/45">السجل الكامل</span></div>
              <table className="w-full text-[14px]">
                <thead><tr className="border-y border-white/[0.06] text-[12px] text-white/40"><th className="px-6 py-3 text-start font-normal">المهارة</th><th className="text-start font-normal">العميل</th><th className="text-start font-normal">الحالة</th><th className="px-6 text-end font-normal">المدة</th></tr></thead>
                <tbody>
                  {runs.map(([s, c, st, d, t]) => (
                    <tr key={s} className="border-b border-white/[0.04]">
                      <td className="px-6 py-4 font-mono text-[13px] text-white/85" dir="ltr" style={{ textAlign: "right" }}>{s}</td>
                      <td className="text-white/70">{c}</td>
                      <td><span className={`rounded-md px-2 py-1 text-[12px] font-medium ${tone[t]}`}>{st}</span></td>
                      <td className="px-6 text-end font-mono text-[13px] text-white/50" dir="ltr">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-5">
              <div className="relative h-[170px] overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
                <Fill><Constellation /></Fill>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-4 start-5 end-5 flex items-end justify-between">
                  <div><div className="text-[13px] text-white/55">محرك المهارات</div><div className="text-[18px] font-semibold">30 مهارة · 5 تدفقات</div></div>
                  <span className="flex items-center gap-2 text-[12px] text-emerald-300"><span className="size-2 rounded-full bg-emerald-400" />يعمل محلياً</span>
                </div>
              </div>
              <div className={`${glass} rounded-2xl p-5`}>
                <div className="text-[15px] font-semibold">حالة التكاملات</div>
                <div className="mt-3 grid gap-2.5 text-[13px]">
                  {[["Supabase", "مهيأ · لم يُختبر"], ["الذكاء الاصطناعي", "غير مهيأ"], ["n8n", "مهيأ · لم يُختبر"], ["Meta / TikTok Ads", "غير مربوط"], ["WhatsApp", "غير مربوط"]].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between rounded-lg bg-black/30 px-3 py-2">
                      <span className="text-white/75" dir="ltr">{k}</span>
                      <span className={v.includes("غير") ? "text-white/40" : "text-amber-300"}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function AdsStudio() {
  const ads = [
    ["TikTok · فيديو 15ث", "ريحة الطائف في بيتك", "#ff4d8d", "بانتظار موافقتك"],
    ["Instagram · ريلز", "هدية تقول كل شي", "#a78bfa", "معتمد"],
    ["Snapchat · قصة", "خصم 15% لأول طلب", "#fbbf24", "مسودة"],
  ];
  return (
    <div className="relative min-h-[900px] overflow-hidden bg-[#050507] text-white">
      <div className="absolute -top-40 start-[-10%] h-[700px] w-[700px] opacity-60"><Fill><Globe /></Fill></div>
      <div className="absolute inset-0 bg-gradient-to-l from-[#050507] via-[#050507]/90 to-[#050507]/50" />
      <Nav />
      <div className="relative z-10 mx-auto max-w-[1280px] px-8 pt-10">
        <Eyebrow>استوديو الإعلانات</Eyebrow>
        <div className="flex items-end justify-between">
          <h1 className="text-[54px] font-bold leading-[1.12] tracking-tight">إعلانات تُكتب وتُصمم<br />بالذكاء الاصطناعي، <span className={grad}>وتُنشر بموافقتك</span></h1>
          <div className="flex gap-2 text-[13px]">{["الكل", "TikTok", "Instagram", "Snapchat"].map((t, i) => <span key={t} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-white text-black" : "border border-white/10 text-white/60"}`}>{t}</span>)}</div>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6">
          {ads.map(([pl, h, c, st]) => (
            <div key={pl} className={`${glass} rounded-2xl p-4`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl" style={{ background: `radial-gradient(circle at 30% 20%, ${c}66, transparent 60%), linear-gradient(160deg,#16131c,#0a0a0d)` }}>
                <div className="absolute start-4 top-4 rounded-md bg-black/50 px-2 py-1 text-[11px] text-white/80 backdrop-blur" dir="ltr">{pl.split(" · ")[0]}</div>
                <div className="absolute inset-x-5 bottom-5">
                  <div className="text-[26px] font-bold leading-[1.25]">{h}</div>
                  <div className="mt-3 inline-flex rounded-lg bg-white px-3 py-1.5 text-[13px] font-semibold text-black">اطلب الآن</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div><div className="text-[14px] font-medium">{pl}</div><div className="text-[12px] text-white/40">مولّد بمهارة ad-copywriter · مراجَع من الفريق</div></div>
                <span className={`rounded-md px-2 py-1 text-[12px] ${st === "معتمد" ? "bg-emerald-400/10 text-emerald-300" : st === "مسودة" ? "bg-white/5 text-white/50" : "bg-[#ff4d8d]/15 text-[#ff8ab5]"}`}>{st}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Mobile() {
  return (
    <div className="relative min-h-[844px] overflow-hidden bg-[#050507] text-white">
      <div className="absolute inset-x-0 top-0 h-[560px]"><Fill><Stream hue={-18} speed={0.6} /></Fill></div>
      <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-[#050507]/60 via-[#050507]/80 to-[#050507]" />
      <div className="relative z-10 flex items-center justify-between px-5 py-4">
        <Logo />
        <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5"><svg width="18" height="18" viewBox="0 0 24 24" stroke="white" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg></span>
      </div>
      <div className="relative z-10 px-5 pt-10">
        <Eyebrow>نظام تشغيل المبيعات بالذكاء الاصطناعي</Eyebrow>
        <h1 className="text-[40px] font-bold leading-[1.15]">حوّل متابعيك إلى <span className={grad}>مبيعات متكررة</span></h1>
        <p className="mt-4 text-[16px] leading-[1.8] text-white/60">خطة 30 يوماً: تحليل، عروض، إعلانات، ومتابعة عملاء — بموافقتك على كل خطوة.</p>
        <div className="mt-7 grid gap-3"><Btn className="justify-center">ابدأ بتحليل متجرك <Arrow /></Btn><Btn kind="ghost" className="justify-center">شاهد كيف يعمل</Btn></div>
        <div className={`${glass} mt-8 rounded-2xl p-5`}>
          <div className="flex items-center justify-between text-[13px] text-white/55"><span className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-400" />محرك النمو</span><Demo /></div>
          <div className="mt-2 text-[30px] font-bold" dir="ltr">SAR 184,320</div>
          <div className="mt-2 h-[90px]"><Area w={340} h={90} /></div>
        </div>
      </div>
    </div>
  );
}

const map: Record<string, () => ReactNode> = { home: Home, services: Services, pricing: Pricing, login: Login, portal: Portal, admin: Admin, ads: AdsStudio, mobile: Mobile };
export default function Screen({ screen }: { screen: string }) {
  const S = map[screen] ?? Home;
  return <div dir="rtl" lang="ar" style={{ fontFamily: "var(--font-readex), system-ui" }}><S /></div>;
}
