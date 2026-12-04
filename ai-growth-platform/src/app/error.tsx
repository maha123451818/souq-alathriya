"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui";

// Root error boundary. Bilingual because it can't read the server dictionary.
export default function RootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main id="main" className="grid min-h-[70svh] place-items-center px-5 text-center">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold text-ink">حدث خطأ · Something went wrong</h1>
        <p className="mt-3 text-ink-soft">تعذّر تحميل الصفحة. حاول مرة أخرى. · The page failed to load. Please try again.</p>
        {error.digest && <p className="mt-2 font-mono text-xs text-muted" dir="ltr">{error.digest}</p>}
        <Button className="mt-8" onClick={reset}>إعادة المحاولة · Retry</Button>
      </div>
    </main>
  );
}
