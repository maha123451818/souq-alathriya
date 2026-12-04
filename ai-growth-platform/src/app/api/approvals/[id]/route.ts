import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { decideApproval } from "@/lib/data";
import { approvalDecisionSchema } from "@/lib/validation/schemas";

/** The organization owner approves, rejects or asks for changes. Nothing is published before "approved". */
export async function POST(request: Request, ctx: RouteContext<"/api/approvals/[id]">) {
  const { id } = await ctx.params;
  const session = await getSession();
  if (!session?.user.organizationId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (session.user.memberRole !== "client_owner") return NextResponse.json({ error: "owner_only" }, { status: 403 });

  const parsed = approvalDecisionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_body", issues: parsed.error.issues }, { status: 422 });
  try {
    await decideApproval(session.user.organizationId, id, parsed.data.decision, parsed.data.comment, session.user.name);
    return NextResponse.json({ ok: true });
  } catch (e) {
    const code = e instanceof Error ? e.message : "error";
    return NextResponse.json({ error: code }, { status: code === "not_found" ? 404 : code === "already_decided" ? 409 : 500 });
  }
}
