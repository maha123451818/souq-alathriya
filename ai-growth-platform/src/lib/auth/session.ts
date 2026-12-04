import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured, supabaseServer } from "@/lib/supabase/server";
import { DEMO_ORG_ID } from "@/lib/demo/seed";
import type { MemberRole, PlatformRole, SessionUser } from "@/lib/types";
import { DEMO_COOKIE, verifyDemo } from "./demo-cookie";

export type Session = { user: SessionUser; mode: "demo" | "live" };

export const getSession = cache(async (): Promise<Session | null> => {
  if (!isSupabaseConfigured()) {
    const role = await verifyDemo((await cookies()).get(DEMO_COOKIE)?.value);
    if (!role) return null;
    return {
      mode: "demo",
      user:
        role === "admin"
          ? { id: "demo-admin", name: "مدير تجريبي", email: "admin@demo.local", role: "admin", organizationId: null, memberRole: null }
          : { id: "demo-client", name: "نورة", email: "client@demo.local", role: "client", organizationId: DEMO_ORG_ID, memberRole: "client_owner" },
    };
  }

  const supabase = await supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;
  const [{ data: profile }, { data: membership }] = await Promise.all([
    supabase.from("profiles").select("full_name, platform_role").eq("id", auth.user.id).maybeSingle(),
    supabase.from("organization_members").select("organization_id, role").eq("user_id", auth.user.id).limit(1).maybeSingle(),
  ]);
  return {
    mode: "live",
    user: {
      id: auth.user.id,
      name: profile?.full_name || auth.user.email || "",
      email: auth.user.email ?? "",
      role: (profile?.platform_role as PlatformRole) ?? "client",
      organizationId: membership?.organization_id ?? null,
      memberRole: (membership?.role as MemberRole) ?? null,
    },
  };
});

/** Client portal guard: signed-in user that belongs to an organization. */
export async function requireClient(): Promise<Session & { user: SessionUser & { organizationId: string } }> {
  const session = await getSession();
  if (!session) redirect("/login?next=/portal");
  if (!session.user.organizationId) {
    if (session.user.role !== "client") redirect("/admin");
    redirect("/login?error=no_org");
  }
  return session as Session & { user: SessionUser & { organizationId: string } };
}

/** Admin area guard: staff or admin. */
export async function requireStaff(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin");
  if (session.user.role === "client") redirect("/portal");
  return session;
}

export async function requireAdmin(): Promise<Session> {
  const session = await requireStaff();
  if (session.user.role !== "admin") redirect("/admin");
  return session;
}
