/**
 * Signed demo-session cookie. Works in both the Node runtime and the proxy (Web Crypto).
 * Only used when Supabase is not configured.
 */
export const DEMO_COOKIE = "numu_demo";
export type DemoRole = "client" | "admin";

const secret = () => process.env.SESSION_SECRET || "numu-demo-only-secret-change-me";

async function hmac(value: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function signDemo(role: DemoRole) {
  return `${role}.${await hmac(role)}`;
}

export async function verifyDemo(cookie: string | undefined): Promise<DemoRole | null> {
  if (!cookie) return null;
  const [role, sig] = cookie.split(".");
  if (role !== "client" && role !== "admin") return null;
  const expected = await hmac(role);
  if (!sig || sig.length !== expected.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0 ? role : null;
}
