import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseService } from "@/lib/supabase/server";
import { isAIConfigured } from "@/lib/ai/provider";
import { isN8nConfigured } from "@/lib/n8n/client";

export const dynamic = "force-dynamic";

/**
 * Reports what is configured, and checks only what can be checked cheaply (a DB round trip).
 * "configured" means the env vars exist; it does not mean the integration has been tested.
 */
export async function GET() {
  let database: "not_configured" | "ok" | "error" = "not_configured";
  if (isSupabaseConfigured()) {
    const svc = supabaseService();
    if (svc) {
      const { error } = await svc.from("plans").select("id", { head: true, count: "exact" });
      database = error ? "error" : "ok";
    }
  }
  return NextResponse.json({
    mode: isSupabaseConfigured() ? "live" : "demo",
    database,
    ai: isAIConfigured() ? "configured_untested" : "not_configured",
    n8n: isN8nConfigured() ? "configured_untested" : "not_configured",
    time: new Date().toISOString(),
  });
}
