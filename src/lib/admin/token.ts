/**
 * Admin session tokens: a small signed payload (HMAC-SHA256 with
 * ADMIN_SESSION_SECRET) kept in an HttpOnly cookie. Uses Web Crypto only,
 * so it runs in the route guard (src/proxy.ts) and on the server alike.
 *
 * Tokens expire after 12 hours and stop working as soon as ADMIN_PASSWORD
 * or ADMIN_SESSION_SECRET changes.
 */

export const SESSION_COOKIE = "rm_admin";
export const SESSION_TTL_SECONDS = 12 * 60 * 60;

const MIN_PASSWORD = 12;
const MIN_SECRET = 32;

const enc = new TextEncoder();

/** Which admin settings are missing or too weak. The dashboard stays locked until both are set. */
export function adminSetup() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  const missing: string[] = [];
  if (password.length < MIN_PASSWORD) missing.push(`ADMIN_PASSWORD (at least ${MIN_PASSWORD} characters)`);
  if (secret.length < MIN_SECRET) missing.push(`ADMIN_SESSION_SECRET (at least ${MIN_SECRET} random characters)`);
  return { ready: missing.length === 0, missing, password, secret };
}

function toB64url(bytes: ArrayBuffer | Uint8Array) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = "";
  for (const b of arr) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s: string) {
  if (!/^[A-Za-z0-9_-]*$/.test(s)) throw new Error("bad encoding");
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const hmacKey = (secret: string) =>
  crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

const sign = async (secret: string, data: string) => new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(data)));

/** Changes whenever the password changes, so older sessions are rejected. */
const passwordVersion = async (password: string, secret: string) => toB64url(await sign(secret, `pv:${password}`)).slice(0, 22);

export async function createSessionToken(): Promise<string | null> {
  const { ready, password, secret } = adminSetup();
  if (!ready) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload = toB64url(
    enc.encode(JSON.stringify({ v: 1, iat: now, exp: now + SESSION_TTL_SECONDS, pv: await passwordVersion(password, secret) })),
  );
  return `${payload}.${toB64url(await sign(secret, payload))}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token || token.length > 512) return false;
  const { ready, password, secret } = adminSetup();
  if (!ready) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  try {
    const valid = await crypto.subtle.verify("HMAC", await hmacKey(secret), fromB64url(sig), enc.encode(payload));
    if (!valid) return false;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload))) as { v?: number; exp?: number; pv?: string };
    return (
      data.v === 1 &&
      typeof data.exp === "number" &&
      data.exp > Math.floor(Date.now() / 1000) &&
      data.pv === (await passwordVersion(password, secret))
    );
  } catch {
    return false;
  }
}

/** Compares a typed password with ADMIN_PASSWORD in constant time. */
export async function passwordMatches(input: string): Promise<boolean> {
  const { ready, password, secret } = adminSetup();
  if (!ready) return false;
  const [a, b] = await Promise.all([sign(secret, `pw:${input}`), sign(secret, `pw:${password}`)]);
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
