import Orb from "./orb";

// Three visual directions for the client to choose from. Lab only, not linked from the site.
const orders = [
  { p: "عطر عود ملكي", c: "جدة", ch: "Instagram", a: "349" },
  { p: "عباية كتان سوداء", c: "الدمام", ch: "TikTok", a: "410" },
  { p: "قهوة مختصة 1 كجم", c: "مكة", ch: "Snapchat", a: "185" },
];

function Nav({ dark = false, accent }: { dark?: boolean; accent: string }) {
  return (
    <header className={`flex items-center justify-between px-14 py-6 ${dark ? "text-white" : "text-[#14231f]"}`}>
      <div className="flex items-center gap-10">
        <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold">تطوير</span>
        <nav className={`flex gap-7 text-[15px] ${dark ? "text-white/70" : "text-[#14231f]/70"}`}>
          <span>الخدمات</span><span>برنامج 30 يوماً</span><span>الباقات</span><span>دراسات الحالة</span>
        </nav>
      </div>
      <div className="flex items-center gap-5 text-[15px]">
        <span>دخول العملاء</span>
        <span className="rounded-full px-5 py-2.5 font-semibold" style={{ background: accent, color: dark ? "#0b1020" : "#fff" }}>حلّل متجرك مجاناً</span>
      </div>
    </header>
  );
}

/* A: متجر — light, commercial, green and gold, a phone showing a real order conversation. */
function A() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#14231f]">
      <Nav accent="#0f5c4a" />
      <section className="grid grid-cols-[1.1fr_1fr] items-center gap-10 px-14 pb-16 pt-10">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[4.6rem] font-extrabold leading-[1.15]">
            متابعينك موجودين.
            <br />
            خلّهم يشترون.
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-[1.9] text-[#14231f]/75">
            برنامج 30 يوماً لمتاجر إنستقرام وتيك توك وواتساب: نحلل متجرك، نجهز العروض والإعلانات، ونتابع عملاءك حتى يكملون الطلب.
          </p>
          <div className="mt-10 flex gap-3">
            <span className="rounded-full bg-[#0f5c4a] px-8 py-4 text-lg font-semibold text-white">حلّل متجرك مجاناً</span>
            <span className="rounded-full border-2 border-[#14231f]/15 px-8 py-4 text-lg font-semibold">شاهد البرنامج</span>
          </div>
          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#14231f]/10 pt-6">
            {[["30", "يوماً، خطة واحدة"], ["8", "خدمات مترابطة"], ["0", "نشر دون موافقتك"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[#0f5c4a]">{n}</p>
                <p className="mt-1 text-sm text-[#14231f]/60">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute inset-x-10 top-16 bottom-0 rounded-[3rem] bg-[#e8c36a]" />
          <div className="relative w-[330px] rounded-[2.8rem] bg-[#14231f] p-3 shadow-2xl">
            <div className="overflow-hidden rounded-[2.2rem] bg-[#efe9df]">
              <div className="flex items-center gap-3 bg-[#0f5c4a] px-5 py-4 text-white">
                <span className="grid size-10 place-items-center rounded-full bg-white/20 font-bold">ر</span>
                <div><p className="font-semibold">ريم، جدة</p><p className="text-xs text-white/70">واتساب</p></div>
              </div>
              <div className="grid gap-3 p-4 text-[15px]">
                <p className="max-w-[80%] justify-self-start rounded-2xl rounded-ss-sm bg-white px-4 py-3">السلام عليكم، عطر العود الملكي متوفر؟</p>
                <p className="max-w-[85%] justify-self-end rounded-2xl rounded-se-sm bg-[#d9f2d0] px-4 py-3">وعليكم السلام، متوفر ✨ وعليه شحن مجاني اليوم. أرسل لك رابط الطلب؟</p>
                <p className="max-w-[60%] justify-self-start rounded-2xl rounded-ss-sm bg-white px-4 py-3">إيه أرسله</p>
                <div className="justify-self-end rounded-2xl bg-white p-3 shadow-sm">
                  <div className="h-28 w-48 rounded-xl bg-gradient-to-br from-[#0f5c4a] to-[#14231f]" />
                  <p className="mt-2 font-semibold">عطر عود ملكي</p>
                  <p className="text-sm text-[#14231f]/60">349 ر.س</p>
                </div>
                <p className="justify-self-center rounded-full bg-[#0f5c4a] px-4 py-1.5 text-sm font-semibold text-white">تم الطلب</p>
              </div>
            </div>
          </div>
          <p className="absolute -bottom-8 text-xs text-[#14231f]/50">مثال توضيحي</p>
        </div>
      </section>
    </main>
  );
}

/* B: جريء — a solid cobalt poster, huge type, sales growing as big blocks. */
function B() {
  const bars = [22, 30, 28, 41, 38, 55, 52, 70, 68, 88];
  return (
    <main className="min-h-screen bg-[#1f3bd6] text-white">
      <Nav dark accent="#ffd84d" />
      <section className="px-14 pb-0 pt-12">
        <h1 className="font-[family-name:var(--font-display)] text-[5.4rem] font-extrabold leading-[1.08]">
          من متابع إلى طلب،
          <br />
          في 30 يوماً
        </h1>
        <div className="mt-4 flex items-end justify-between gap-10">
          <div>
            <p className="max-w-lg text-xl leading-[1.9] text-white/80">نحلل متجرك، نصنع إعلاناتك، ونتابع كل عميل حتى يشتري. وما ننشر شي إلا بموافقتك.</p>
            <div className="mt-8 flex gap-3">
              <span className="rounded-full bg-[#ffd84d] px-8 py-4 text-lg font-bold text-[#0b1020]">حلّل متجرك مجاناً</span>
              <span className="rounded-full bg-white/10 px-8 py-4 text-lg font-semibold">كيف نشتغل</span>
            </div>
          </div>
          <div className="flex h-56 items-end gap-2" aria-hidden>
            {bars.map((h, i) => (
              <span key={i} className={`w-11 rounded-t-xl ${i === bars.length - 1 ? "bg-[#ffd84d]" : "bg-white/25"}`} style={{ height: `${h * 2.4}px` }} />
            ))}
          </div>
        </div>
      </section>
      <div className="mt-14 grid grid-cols-3 bg-[#f4f1ea] text-[#0b1020]">
        {orders.map((o) => (
          <div key={o.p} className="border-s border-[#0b1020]/10 px-14 py-8 first:border-0">
            <p className="text-sm text-[#0b1020]/55">{o.ch}، {o.c}</p>
            <p className="mt-1 text-xl font-bold">{o.p}</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#1f3bd6]">{o.a} ر.س</p>
          </div>
        ))}
      </div>
    </main>
  );
}

/* C: ثلاثي الأبعاد — ThreeUI energy orb as the store's "pulse", orders floating around it. */
function C() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-y-0 left-0 -z-10 w-[60%]"><Orb /></div>
      <Nav dark accent="#5eead4" />
      <section className="grid grid-cols-[1fr_1.1fr] items-center gap-6 px-14 pt-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[4.4rem] font-extrabold leading-[1.15]">نبض متجرك، في مكان واحد</h1>
          <p className="mt-7 max-w-xl text-xl leading-[1.9] text-white/70">كل طلب، كل إعلان، كل عميل ينتظر الرد. لوحة واحدة يديرها فريقنا معك لمدة 30 يوماً.</p>
          <div className="mt-10 flex gap-3">
            <span className="rounded-full bg-[#5eead4] px-8 py-4 text-lg font-bold text-[#050816]">حلّل متجرك مجاناً</span>
            <span className="rounded-full border border-white/20 px-8 py-4 text-lg">جرّب اللوحة</span>
          </div>
        </div>
        <div className="relative h-[620px]">
          {orders.map((o, i) => (
            <div
              key={o.p}
              className="absolute w-60 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl"
              style={[{ top: "8%", right: "4%" }, { top: "44%", left: "0%" }, { bottom: "8%", right: "14%" }][i]}
            >
              <p className="text-xs text-white/55">{o.ch}، {o.c}</p>
              <p className="mt-1 font-semibold">{o.p}</p>
              <p className="mt-1 text-lg font-bold text-[#5eead4]">{o.a} ر.س</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default async function Page({ params }: { params: Promise<{ d: string }> }) {
  const { d } = await params;
  return d === "b" ? <B /> : d === "c" ? <C /> : <A />;
}
