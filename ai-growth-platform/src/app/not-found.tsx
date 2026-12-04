import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { buttonClass } from "@/components/ui";
import { FlowerField } from "@/components/visuals/flower-field";

export default async function NotFound() {
  const { t } = await getDictionary();
  return (
    <main id="main" className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-gradient-to-b from-mist to-white px-5 text-center">
      <FlowerField density={0.6} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <div>
        <p className="text-gradient text-8xl font-bold" dir="ltr">404</p>
        <h1 className="mt-4 text-3xl font-bold text-ink">{t.common.notFoundTitle}</h1>
        <p className="mt-3 text-ink-soft">{t.common.notFoundBody}</p>
        <Link href="/" className={buttonClass("primary", "lg", "mt-8")}>{t.common.backHome}</Link>
      </div>
    </main>
  );
}
