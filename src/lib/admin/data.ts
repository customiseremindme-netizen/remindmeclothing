/**
 * Admin data access (server-side only). Every function checks the admin
 * session itself before touching the database, so no page, action or
 * route can read or change records without being logged in.
 */
import "server-only";
import { isAdmin } from "./session";
import { isStatus, type RecordKind } from "./statuses";
import { isStorageConfigured, query, rest, signedFileUrl, totalFrom } from "@/lib/supabase";
import { ENQUIRY_BUCKET } from "@/lib/enquiries";
import { APPLICATION_BUCKET } from "@/lib/applications";
import { enquiry as enquiryContent } from "@/data/content";

export { isStorageConfigured };

export type EnquiryRecord = {
  id: string;
  created_at: string;
  full_name: string;
  company: string | null;
  phone: string;
  email: string | null;
  garment_type: string;
  quantity: string;
  message: string;
  reference_file_name: string | null;
  reference_path: string | null;
  status: string;
  notes: string | null;
  updated_at: string | null;
};

export type ApplicationRecord = {
  id: string;
  created_at: string;
  role: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  linkedin: string | null;
  experience: string;
  message: string;
  cv_file_name: string | null;
  cv_path: string | null;
  status: string;
  notes: string | null;
  updated_at: string | null;
};

export const PAGE_SIZE = 25;
const EXPORT_LIMIT = 5000;

const TABLE: Record<RecordKind, string> = { enquiry: "enquiries", application: "applications" };
const BUCKET: Record<RecordKind, string> = { enquiry: ENQUIRY_BUCKET, application: APPLICATION_BUCKET };
const SEARCH_COLUMNS: Record<RecordKind, string[]> = {
  enquiry: ["full_name", "company", "email", "phone", "garment_type", "message"],
  application: ["full_name", "email", "phone", "country", "role", "message"],
};

async function assertAdmin() {
  if (!(await isAdmin())) throw new Error("Not authorised");
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isRecordId = (id: string) => UUID.test(id);

/** Keeps letters, numbers and a few safe symbols, so a search can't change the meaning of the database filter. */
export const cleanSearch = (q?: string | null) =>
  Array.from(
    (q ?? "")
      .replace(/[^\p{L}\p{M}\p{N}\s@+._'-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim(),
  )
    .slice(0, 60)
    .join("")
    .trim();

function filters(kind: RecordKind, status?: string, q?: string) {
  const term = cleanSearch(q);
  return {
    status: status && isStatus(kind, status) ? `eq.${status}` : undefined,
    or: term ? `(${SEARCH_COLUMNS[kind].map((c) => `${c}.ilike."*${term}*"`).join(",")})` : undefined,
  };
}

export async function listRecords<T>(kind: RecordKind, opts: { status?: string; q?: string; page?: number }) {
  await assertAdmin();
  const page = Math.max(1, Math.floor(opts.page || 1));
  const res = await rest(
    `${TABLE[kind]}?${query({
      select: "*",
      order: "created_at.desc",
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
      ...filters(kind, opts.status, opts.q),
    })}`,
    { prefer: "count=exact" },
  );
  return { rows: (await res.json()) as T[], total: totalFrom(res), page };
}

/** How many records sit in each stage (for the filter tabs). */
export async function statusCounts(kind: RecordKind) {
  await assertAdmin();
  const res = await rest(`${TABLE[kind]}?${query({ select: "status", limit: EXPORT_LIMIT })}`);
  const counts: Record<string, number> = {};
  for (const r of (await res.json()) as { status: string }[]) counts[r.status] = (counts[r.status] ?? 0) + 1;
  return counts;
}

export async function getRecord<T>(kind: RecordKind, id: string): Promise<T | null> {
  await assertAdmin();
  if (!isRecordId(id)) return null;
  const res = await rest(`${TABLE[kind]}?${query({ select: "*", id: `eq.${id}`, limit: 1 })}`);
  return ((await res.json()) as T[])[0] ?? null;
}

export async function updateRecord(kind: RecordKind, id: string, patch: { status: string; notes: string }) {
  await assertAdmin();
  if (!isRecordId(id) || !isStatus(kind, patch.status)) throw new Error("Invalid update");
  await rest(`${TABLE[kind]}?${query({ id: `eq.${id}` })}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: { status: patch.status, notes: patch.notes.trim().slice(0, 4000) || null, updated_at: new Date().toISOString() },
  });
}

/** Rows for a CSV download (same filters as the list, up to 5,000). */
export async function exportRecords<T>(kind: RecordKind, opts: { status?: string; q?: string }) {
  await assertAdmin();
  const res = await rest(
    `${TABLE[kind]}?${query({ select: "*", order: "created_at.desc", limit: EXPORT_LIMIT, ...filters(kind, opts.status, opts.q) })}`,
  );
  return (await res.json()) as T[];
}

/** A 10-minute download link for an attached reference file or CV. */
export async function fileLink(kind: RecordKind, path: string | null) {
  await assertAdmin();
  return path ? signedFileUrl(BUCKET[kind], path) : null;
}

/* ---------- Overview ---------- */

const IST_OFFSET = 5.5 * 60 * 60 * 1000; // dates are grouped in India time
const DAY = 24 * 60 * 60 * 1000;
const ist = (t: number) => new Date(t + IST_OFFSET); // read with getUTC*()

function monthKey(d: Date) {
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
}

const monthName = (key: number) =>
  new Date(Date.UTC(Math.floor(key / 12), key % 12, 1)).toLocaleString("en-GB", { month: "long", timeZone: "UTC" });

export type Overview = Awaited<ReturnType<typeof overview>>;

export async function overview() {
  await assertAdmin();
  const [enqRes, recentRes, appRes] = await Promise.all([
    rest(`enquiries?${query({ select: "created_at,status,garment_type,quantity", order: "created_at.desc", limit: EXPORT_LIMIT })}`),
    rest(`enquiries?${query({ select: "*", order: "created_at.desc", limit: 5 })}`),
    // The applications table is optional: older databases may not have it yet.
    rest(`applications?${query({ select: "status", limit: EXPORT_LIMIT })}`).catch(() => null),
  ]);
  const rows = (await enqRes.json()) as Pick<EnquiryRecord, "created_at" | "status" | "garment_type" | "quantity">[];
  const recent = (await recentRes.json()) as EnquiryRecord[];
  const apps = appRes ? ((await appRes.json()) as { status: string }[]) : null;

  const now = ist(Date.now());
  const thisMonth = monthKey(now);

  // 12 weeks, Monday to Sunday, oldest first
  const thisWeekStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - ((now.getUTCDay() + 6) % 7));
  const firstWeek = thisWeekStart - 11 * 7 * DAY;
  const weeks = Array.from({ length: 12 }, (_, i) => {
    const start = firstWeek + i * 7 * DAY;
    const fmt = (t: number) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
    return { label: fmt(start), range: `${fmt(start)} – ${fmt(start + 6 * DAY)}`, count: 0 };
  });

  const byStatus: Record<string, number> = {};
  const byGarment = new Map<string, number>();
  const byQuantity = new Map<string, number>(enquiryContent.quantities.map((q) => [q, 0]));
  let monthCount = 0;
  let lastMonthCount = 0;

  for (const r of rows) {
    const d = ist(new Date(r.created_at).getTime());
    const m = monthKey(d);
    if (m === thisMonth) monthCount++;
    else if (m === thisMonth - 1) lastMonthCount++;
    const w = Math.floor((d.getTime() - firstWeek) / (7 * DAY));
    if (w >= 0 && w < 12) weeks[w].count++;
    byStatus[r.status] = (byStatus[r.status] ?? 0) + 1;
    byGarment.set(r.garment_type, (byGarment.get(r.garment_type) ?? 0) + 1);
    byQuantity.set(r.quantity, (byQuantity.get(r.quantity) ?? 0) + 1);
  }

  return {
    enquiries: {
      total: rows.length,
      thisMonth: monthCount,
      lastMonth: lastMonthCount,
      monthLabel: monthName(thisMonth),
      lastMonthLabel: monthName(thisMonth - 1),
      byStatus,
      weeks,
      byGarment: [...byGarment].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
      byQuantity: [...byQuantity].map(([name, count]) => ({ name, count })),
    },
    recent,
    applications: apps && {
      total: apps.length,
      new: apps.filter((a) => a.status === "new").length,
    },
  };
}
