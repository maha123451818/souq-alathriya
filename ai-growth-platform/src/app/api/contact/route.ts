import { NextResponse } from "next/server";
import { submitContact } from "@/lib/forms/public-actions";

export async function POST(request: Request) {
  const json = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const form = new FormData();
  for (const [k, v] of Object.entries(json ?? {})) if (typeof v === "string") form.set(k, v);
  const res = await submitContact(undefined, form);
  if (res?.ok) return NextResponse.json({ ok: true }, { status: 201 });
  return NextResponse.json(res, { status: res && "errors" in res && res.errors._ ? 500 : 422 });
}
