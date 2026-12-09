import type { NextRequest } from "next/server";
import { isAdmin } from "@/lib/admin/session";
import { exportRecords, type ApplicationRecord } from "@/lib/admin/data";
import { statusLabel } from "@/lib/admin/statuses";
import { csvResponse } from "@/lib/admin/csv";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) return new Response("Not authorised", { status: 401, headers: { "Cache-Control": "no-store" } });
  const sp = request.nextUrl.searchParams;
  const rows = await exportRecords<ApplicationRecord>("application", { status: sp.get("status") ?? undefined, q: sp.get("q") ?? undefined });
  return csvResponse(
    `applications-${new Date().toISOString().slice(0, 10)}.csv`,
    ["Received", "Name", "Role", "Email", "Phone", "Country", "Experience", "LinkedIn", "About", "CV file", "Stage", "Notes"],
    rows.map((r) => [
      r.created_at,
      r.full_name,
      r.role,
      r.email,
      r.phone,
      r.country,
      r.experience,
      r.linkedin,
      r.message,
      r.cv_file_name,
      statusLabel("application", r.status),
      r.notes,
    ]),
  );
}
