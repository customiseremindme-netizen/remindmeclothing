/**
 * Admin session cookie helpers (server-side only).
 *
 * Every admin page, server action and export route calls requireAdmin()
 * itself; the route guard in src/proxy.ts is only a first, fast check.
 */
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, createSessionToken, verifySessionToken } from "./token";

const COOKIE_PATH = "/admin";

export async function startSession() {
  const token = await createSessionToken();
  if (!token) throw new Error("Admin login is not configured.");
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: COOKIE_PATH,
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: COOKIE_PATH,
    maxAge: 0,
  });
}

export async function isAdmin() {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Sends anyone without a valid session to the login page. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
