"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured, supabaseServer } from "@/lib/supabase/server";
import { DEMO_COOKIE, signDemo } from "./demo-cookie";

export type LoginState = { error?: "invalid" | "not_available" } | undefined;

const safeNext = (value: FormDataEntryValue | null, fallback: string) => {
  const v = typeof value === "string" ? value : "";
  return v.startsWith("/") && !v.startsWith("//") ? v : fallback;
};

export async function loginWithPassword(_: LoginState, formData: FormData): Promise<LoginState> {
  if (!isSupabaseConfigured()) return { error: "not_available" };
  const parsed = z.object({ email: z.email(), password: z.string().min(6) }).safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "invalid" };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "invalid" };
  redirect(safeNext(formData.get("next"), "/portal"));
}

export async function loginDemo(formData: FormData) {
  if (isSupabaseConfigured()) redirect("/login");
  const role = formData.get("role") === "admin" ? "admin" : "client";
  (await cookies()).set(DEMO_COOKIE, await signDemo(role), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  redirect(role === "admin" ? "/admin" : "/portal");
}

export async function logout() {
  (await cookies()).delete(DEMO_COOKIE);
  if (isSupabaseConfigured()) {
    const supabase = await supabaseServer();
    await supabase.auth.signOut();
  }
  redirect("/login");
}
