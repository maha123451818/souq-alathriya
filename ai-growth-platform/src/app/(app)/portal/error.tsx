"use client";

import { Button, ErrorState } from "@/components/ui";

export default function PortalError({ reset }: { error: Error; reset: () => void }) {
  return <ErrorState title="حدث خطأ · Something went wrong" body="تعذّر تحميل هذا القسم. · This section failed to load." action={<Button onClick={reset}>إعادة المحاولة · Retry</Button>} />;
}
