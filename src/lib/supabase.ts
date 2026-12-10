/**
 * Minimal Supabase client (server-side only), using the REST APIs directly.
 *
 * It authenticates with the service-role key, which bypasses row-level
 * security, so this module must never be imported into browser code. The
 * tables keep row-level security on with no policies, so the public anon
 * key cannot read or write anything.
 */
import "server-only";

export function supabaseEnv() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return url && key ? { url, key } : null;
}

export const isStorageConfigured = () => supabaseEnv() !== null;

function env() {
  const e = supabaseEnv();
  if (!e) throw new Error("Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).");
  return e;
}

const auth = (key: string) => ({ Authorization: `Bearer ${key}`, apikey: key });

/** Encodes query parameters for PostgREST (spaces as %20, never "+"). */
export function query(params: Record<string, string | number | undefined>) {
  return Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join("&");
}

/** Calls the PostgREST API, e.g. rest("enquiries?select=*"). Throws on failure. */
export async function rest(path: string, init: { method?: string; body?: unknown; prefer?: string } = {}) {
  const { url, key } = env();
  const method = init.method ?? "GET";
  const res = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers: {
      ...auth(key),
      ...(init.body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase ${method} ${path.split("?")[0]} failed (${res.status}): ${detail.slice(0, 300)}`);
  }
  return res;
}

/** Total row count from a `Prefer: count=exact` response ("0-24/57" → 57). */
export function totalFrom(res: Response) {
  const total = Number(res.headers.get("content-range")?.split("/")[1]);
  return Number.isFinite(total) ? total : 0;
}

const encodePath = (path: string) => path.split("/").map(encodeURIComponent).join("/");

/* Stored files take the extension of their checked type, never the uploader's (no "CV.jar"). */
const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

/** Uploads a file to a private storage bucket. Returns its path, or undefined if the upload failed. */
export async function uploadFile(bucket: string, file: File): Promise<string | undefined> {
  const { url, key } = env();
  const base = file.name.replace(/\.[^.]*$/, "").replace(/[^\w-]+/g, "_").slice(-60) || "file";
  const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${base}.${EXTENSIONS[file.type] ?? "bin"}`;
  const res = await fetch(`${url}/storage/v1/object/${bucket}/${encodePath(path)}`, {
    method: "POST",
    headers: { ...auth(key), "Content-Type": file.type || "application/octet-stream", "x-upsert": "false" },
    body: Buffer.from(await file.arrayBuffer()),
    cache: "no-store",
  });
  // A missing bucket should not lose the submission itself.
  if (!res.ok) {
    console.error(`Upload to "${bucket}" failed`, res.status, (await res.text().catch(() => "")).slice(0, 300));
    return undefined;
  }
  return path;
}

/** A short-lived download link to a private file (admin dashboard only). */
export async function signedFileUrl(bucket: string, path: string, expiresIn = 600): Promise<string | null> {
  const { url, key } = env();
  const res = await fetch(`${url}/storage/v1/object/sign/${bucket}/${encodePath(path)}`, {
    method: "POST",
    headers: { ...auth(key), "Content-Type": "application/json" },
    body: JSON.stringify({ expiresIn }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = (await res.json().catch(() => null)) as { signedURL?: string; signedUrl?: string } | null;
  const signed = json?.signedURL ?? json?.signedUrl;
  return typeof signed === "string" && signed.startsWith("/") ? `${url}/storage/v1${signed}` : null;
}
