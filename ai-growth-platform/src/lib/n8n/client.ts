import "server-only";
import { signPayload } from "./signature";

export function isN8nConfigured() {
  return Boolean(process.env.N8N_BASE_URL && process.env.N8N_WEBHOOK_SECRET);
}

/**
 * Starts an n8n workflow through its webhook trigger (`${N8N_BASE_URL}/webhook/<workflowId>`),
 * signed the same way n8n signs its calls back to us. Returns what happened; it never
 * pretends a workflow started when n8n is not configured or did not answer 2xx.
 */
export async function triggerWorkflow(workflowId: string, payload: Record<string, unknown>) {
  if (!isN8nConfigured()) return { ok: false as const, code: "n8n_not_configured" };
  const body = JSON.stringify({ workflowId, ...payload });
  const { timestamp, signature } = await signPayload(process.env.N8N_WEBHOOK_SECRET!, body);
  try {
    const res = await fetch(`${process.env.N8N_BASE_URL!.replace(/\/$/, "")}/webhook/${encodeURIComponent(workflowId)}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-numu-timestamp": timestamp, "x-numu-signature": signature },
      body,
      signal: AbortSignal.timeout(15_000),
    });
    return res.ok ? { ok: true as const } : { ok: false as const, code: `n8n_http_${res.status}` };
  } catch {
    return { ok: false as const, code: "n8n_unreachable" };
  }
}
