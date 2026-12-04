import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import { buttonClass } from "@/components/ui";

export default async function NotFound() {
  const { t } = await getDictionary();
  return (
    <main id="main" className="grid min-h-svh place-items-center bg-paper px-5 text-center text-ink">
      <div>
        <p className="font-[family-name:var(--font-display)] text-9xl font-extrabold text-fuchsia-brand" dir="ltr">404</p>
        <h1 className="mt-4 text-3xl font-bold">{t.common.notFoundTitle}</h1>
        <p className="mt-3 text-ink-soft">{t.common.notFoundBody}</p>
        <Link href="/" className={buttonClass("primary", "lg", "mt-8")}>{t.common.backHome}</Link>
      </div>
    </main>
  );
}
