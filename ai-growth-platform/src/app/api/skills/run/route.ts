import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth/session";
import { runSkill } from "@/lib/ai/run-skill";

const body = z.object({ skillId: z.string().min(1), organizationId: z.string().min(1), input: z.record(z.string(), z.unknown()) });

/** Staff/admin run a skill for an organization. The AI key stays on the server. */
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (session.user.role === "client") return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const parsed = body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_body" }, { status: 400 });

  const result = await runSkill({ skillId: parsed.data.skillId, orgId: parsed.data.organizationId, input: parsed.data.input, triggeredBy: "user", userId: session.mode === "live" ? session.user.id : null });
  if (result.ok) return NextResponse.json(result);
  const status = { unknown_skill: 404, skill_disabled: 409, invalid_input: 422, ai_not_configured: 503, refused: 422, invalid_output: 502, rate_limited: 429, provider_error: 502 }[result.code];
  return NextResponse.json(result, { status });
}
