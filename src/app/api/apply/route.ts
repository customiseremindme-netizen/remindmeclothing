import { NextResponse } from "next/server";
import { storeApplication } from "@/lib/applications";
import { CV_MAX_BYTES, readApplication, validateApplication } from "@/lib/application-validation";
import { fileContentMatchesType } from "@/lib/file-check";
import { clientIp, rateLimiter, sameOrigin } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = CV_MAX_BYTES + 256 * 1024; // CV + form fields
const limiter = rateLimiter(3, 30 * 60 * 1000); // 3 applications per 30 minutes per visitor

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, error: "Invalid request." }, 403);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json({ ok: false, errors: { cv: "File is too large — maximum 4 MB." } }, 413);

  if (limiter.limited(clientIp(request.headers))) {
    return json({ ok: false, error: "Too many applications in a short time. Please wait a while or email us instead." }, 429);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (String(form.get("website") ?? "").length > 0) return json({ ok: true, mode: "demo" });

  const fields = readApplication(form);
  const raw = form.get("cv");
  const cv = raw instanceof File && raw.size > 0 ? raw : null;

  const errors = validateApplication(fields, cv);
  if (!errors.cv && cv && !(await fileContentMatchesType(cv))) {
    errors.cv = "That file doesn't look like a valid PDF or Word document.";
  }
  if (Object.keys(errors).length > 0 || !cv) return json({ ok: false, errors }, 422);

  try {
    const result = await storeApplication(fields, cv);
    return json({ ok: true, mode: result.mode });
  } catch (error) {
    console.error(error);
    return json({ ok: false, error: "We couldn't send your application right now. Please try again or email us." }, 500);
  }
}

/* Anything other than POST is refused. */
export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
