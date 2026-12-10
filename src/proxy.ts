import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin/token";

/**
 * 1. Single address: on production deployments, any host other than the main
 *    one (remindmeclothing.vercel.app, the git-branch alias, per-deployment
 *    *.vercel.app URLs) gets a permanent redirect to www.remindmeclothing.com,
 *    keeping the path and query. Preview deployments and local dev are untouched.
 *
 * 2. Route guard for the admin dashboard: anyone without a valid session
 *    cookie is sent to /admin/login. Pages, actions and the CSV export also
 *    check the session themselves, so this is a fast first gate, not the only one.
 */
const MAIN_HOST = "www.remindmeclothing.com";

export async function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  if (process.env.VERCEL_ENV === "production" && host && host !== MAIN_HOST) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${MAIN_HOST}`);
    return NextResponse.redirect(target, 308);
  }

  const path = request.nextUrl.pathname;
  if (path !== "/admin" && !path.startsWith("/admin/")) return NextResponse.next();
  if (path === "/admin/login") return NextResponse.next();
  if (await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = {
  // Everything except Next's build assets and image optimiser.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
