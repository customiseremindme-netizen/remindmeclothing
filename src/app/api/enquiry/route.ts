import { NextResponse } from "next/server";
import { storeEnquiry } from "@/lib/enquiries";
import { MAX_FILE_BYTES, readFields, validateEnquiry } from "@/lib/validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = MAX_FILE_BYTES + 256 * 1024; // file + form fields
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 }; // 5 enquiries per 10 minutes per visitor

/* Best-effort per-instance rate limit; resets when the serverless instance does. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > RATE_LIMIT.max;
}

/** Only accept posts from this site's own pages (blocks cross-site form spam). */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // some privacy tools strip Origin on same-site posts
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Check the file really is what its type claims, from its first bytes. */
async function fileContentMatchesType(file: File) {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const starts = (...sig: number[]) => sig.every((v, i) => b[i] === v);
  switch (file.type) {
    case "image/jpeg":
      return starts(0xff, 0xd8, 0xff);
    case "image/png":
      return starts(0x89, 0x50, 0x4e, 0x47);
    case "image/webp":
      return starts(0x52, 0x49, 0x46, 0x46) && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
    case "application/pdf":
      return starts(0x25, 0x50, 0x44, 0x46);
    default:
      return false;
  }
}

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, error: "Invalid request." }, 403);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json({ ok: false, errors: { reference: "File is too large — maximum 4 MB." } }, 413);

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many enquiries in a short time. Please wait a few minutes or contact us directly." }, 429);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (String(form.get("website") ?? "").length > 0) {
    return json({ ok: true, mode: "demo" });
  }

  const fields = readFields(form);
  const rawFile = form.get("reference");
  const file = rawFile instanceof File && rawFile.size > 0 ? rawFile : null;

  const errors = validateEnquiry(fields, file);
  if (!errors.reference && file && !(await fileContentMatchesType(file))) {
    errors.reference = "That file doesn't look like a valid JPG, PNG, WEBP or PDF.";
  }
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, errors }, 422);
  }

  try {
    const result = await storeEnquiry({ ...fields, referenceFileName: file?.name }, file);
    return json({ ok: true, mode: result.mode });
  } catch (error) {
    console.error(error);
    return json(
      { ok: false, error: "We couldn't send your enquiry right now. Please try again or contact us directly." },
      500,
    );
  }
}

/* Anything other than POST is refused. */
export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
