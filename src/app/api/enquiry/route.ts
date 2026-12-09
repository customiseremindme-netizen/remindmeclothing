import { NextResponse } from "next/server";
import { storeEnquiry } from "@/lib/enquiries";
import { fileContentMatchesType } from "@/lib/file-check";
import { clientIp, rateLimiter, sameOrigin } from "@/lib/rate-limit";
import { MAX_FILE_BYTES, readFields, validateEnquiry } from "@/lib/validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = MAX_FILE_BYTES + 256 * 1024; // file + form fields
const limiter = rateLimiter(5, 10 * 60 * 1000); // 5 enquiries per 10 minutes per visitor

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, error: "Invalid request." }, 403);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json({ ok: false, errors: { reference: "File is too large — maximum 4 MB." } }, 413);

  if (limiter.limited(clientIp(request.headers))) {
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
