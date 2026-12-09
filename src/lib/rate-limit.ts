/**
 * Best-effort in-memory rate limiting. Each serverless instance keeps its
 * own counts, which still stops form floods and password guessing from a
 * single visitor.
 */
export function rateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  const recent = (key: string) => (hits.get(key) ?? []).filter((t) => Date.now() - t < windowMs);
  const hit = (key: string) => {
    if (hits.size > 5000) hits.clear(); // keep memory bounded
    hits.set(key, [...recent(key), Date.now()]);
  };
  return {
    /** True once `key` has reached the limit inside the window. */
    blocked: (key: string) => recent(key).length >= max,
    /** Records one hit for `key`. */
    hit,
    /** Records a hit and reports whether `key` is now over the limit. */
    limited(key: string) {
      hit(key);
      return recent(key).length > max;
    },
  };
}

/** The visitor's IP address as reported by the hosting proxy (Vercel sets x-forwarded-for). */
export function clientIp(headers: Headers) {
  return (headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || headers.get("x-real-ip") || "unknown";
}

/** Only accept posts from this site's own pages (blocks cross-site form spam). */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // some privacy tools strip Origin on same-site posts
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}
