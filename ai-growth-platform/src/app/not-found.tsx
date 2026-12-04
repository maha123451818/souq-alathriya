import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { buttonClass } from "@/components/ui";
import { ThreeUIVisual } from "@/components/visuals/threeui";

export default async function NotFound() {
  const { t } = await getDictionary();
  return (
    <main id="main" className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-night px-5 text-center text-white">
      <ThreeUIVisual kind="stream" className="!absolute inset-0 -z-10 opacity-60" />
      <div>
        <p className="font-[family-name:var(--font-display)] text-8xl font-extrabold text-saffron" dir="ltr">404</p>
        <h1 className="mt-4 text-3xl font-bold">{t.common.notFoundTitle}</h1>
        <p className="mt-3 text-white/70">{t.common.notFoundBody}</p>
        <Link href="/" className={buttonClass("primary", "lg", "mt-8")}>{t.common.backHome}</Link>
      </div>
    </main>
  );
}
