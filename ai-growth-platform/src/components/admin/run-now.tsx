"use client";

import { useActionState } from "react";
import { runWorkflowNow, type RunNowState } from "@/lib/admin/actions";
import { Button } from "@/components/ui";

export function RunNowButton({ id, label, messages }: { id: string; label: string; messages: Record<string, string> }) {
  const [state, action, pending] = useActionState<RunNowState, FormData>(runWorkflowNow, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <Button size="sm" variant="secondary" disabled={pending}>{label}</Button>
      {state?.code && (
        <span role="status" className={state.code === "started" ? "text-sm text-ok" : "text-sm text-warn"}>
          {messages[state.code] ?? state.code}
        </span>
      )}
    </form>
  );
}
