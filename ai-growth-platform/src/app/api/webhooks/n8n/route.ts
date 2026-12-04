import { NextResponse } from "next/server";
import { z } from "zod";
import { verifySignature } from "@/lib/n8n/signature";
import { runSkill } from "@/lib/ai/run-skill";

const event = z.discriminatedUnion("action", [
  z.object({ action: z.literal("run_skill"), skillId: z.string(), organizationId: z.string(), input: z.record(z.string(), z.unknown()) }),
  z.object({ action: z.literal("ping") }),
]);

/**
 * Entry point for n8n. Requests must be signed with N8N_WEBHOOK_SECRET (see lib/n8n/signature.ts).
 * n8n can run skills; it cannot approve, publish or send anything to customers.
 */
export async function POST(request: Request) {
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "n8n_not_configured" }, { status: 503 });

  const raw = await request.text();
  const ok = await verifySignature(secret, raw, request.headers.get("x-numu-timestamp"), request.headers.get("x-numu-signature"));
  if (!ok) return NextResponse.json({ error: "invalid_signature" }, { status: 401 });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const parsed = event.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "invalid_event" }, { status: 400 });

  if (parsed.data.action === "ping") return NextResponse.json({ ok: true, at: new Date().toISOString() });
  const result = await runSkill({ skillId: parsed.data.skillId, orgId: parsed.data.organizationId, input: parsed.data.input, triggeredBy: "n8n" });
  return NextResponse.json(result, { status: result.ok ? 200 : result.code === "ai_not_configured" ? 503 : 422 });
}
