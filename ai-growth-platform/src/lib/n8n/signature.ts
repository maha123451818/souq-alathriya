import "server-only";

/**
 * HMAC-SHA256 signatures shared with n8n. Header `x-numu-timestamp` (unix seconds)
 * and `x-numu-signature` = hex(HMAC(secret, `${timestamp}.${rawBody}`)).
 * Requests older than 5 minutes are rejected to stop replays.
 */
const MAX_SKEW_SECONDS = 300;

async function hmac(secret: string, payload: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function signPayload(secret: string, rawBody: string, timestamp = Math.floor(Date.now() / 1000)) {
  return { timestamp: String(timestamp), signature: await hmac(secret, `${timestamp}.${rawBody}`) };
}

export async function verifySignature(secret: string, rawBody: string, timestamp: string | null, signature: string | null) {
  if (!timestamp || !signature || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > MAX_SKEW_SECONDS) return false;
  return safeEqual(await hmac(secret, `${timestamp}.${rawBody}`), signature);
}
