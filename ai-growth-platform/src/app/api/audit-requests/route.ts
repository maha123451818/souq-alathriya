import { NextResponse } from "next/server";
import { submitAuditRequest } from "@/lib/forms/public-actions";

/** JSON variant of the audit form (same validation as the page). */
export async function POST(request: Request) {
  const res = await submitAuditRequest(await request.json().catch(() => null));
  if (res?.ok) return NextResponse.json({ ok: true, id: res.id }, { status: 201 });
  return NextResponse.json(res, { status: res && "errors" in res && res.errors._ ? 500 : 422 });
}
