"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminSetup, passwordMatches } from "@/lib/admin/token";
import { endSession, isAdmin, startSession } from "@/lib/admin/session";
import { updateRecord } from "@/lib/admin/data";
import { isStatus, type RecordKind } from "@/lib/admin/statuses";
import { clientIp, rateLimiter } from "@/lib/rate-limit";

/* 5 wrong passwords per visitor per 15 minutes, each answered slowly. */
const failedLogins = rateLimiter(5, 15 * 60 * 1000);

export type LoginState = { error: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  if (!adminSetup().ready) return { error: "The dashboard isn't set up yet." };
  const ip = clientIp(await headers());
  if (failedLogins.blocked(ip)) return { error: "Too many attempts. Please wait 15 minutes and try again." };

  const password = String(form.get("password") ?? "").slice(0, 256);
  if (!(await passwordMatches(password))) {
    failedLogins.hit(ip);
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { error: "That password isn't right." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export type SaveState = { ok: boolean; message: string; at?: number };

/** Saves the stage and internal notes of an enquiry or application. */
export async function saveRecord(kind: RecordKind, id: string, _prev: SaveState, form: FormData): Promise<SaveState> {
  if (!(await isAdmin())) redirect("/admin/login");
  if (kind !== "enquiry" && kind !== "application") return { ok: false, message: "Invalid request." };

  const status = String(form.get("status") ?? "");
  const notes = String(form.get("notes") ?? "");
  if (!isStatus(kind, status)) return { ok: false, message: "Please choose a stage." };

  try {
    await updateRecord(kind, id, { status, notes });
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Couldn't save — please try again." };
  }
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Saved", at: Date.now() };
}
