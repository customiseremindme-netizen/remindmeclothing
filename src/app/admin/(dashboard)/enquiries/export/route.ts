import type { NextRequest } from "next/server";
import { isAdmin } from "@/lib/admin/session";
import { exportRecords, type EnquiryRecord } from "@/lib/admin/data";
import { statusLabel } from "@/lib/admin/statuses";
import { csvResponse } from "@/lib/admin/csv";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) return new Response("Not authorised", { status: 401, headers: { "Cache-Control": "no-store" } });
  const sp = request.nextUrl.searchParams;
  const rows = await exportRecords<EnquiryRecord>("enquiry", { status: sp.get("status") ?? undefined, q: sp.get("q") ?? undefined });
  return csvResponse(
    `enquiries-${new Date().toISOString().slice(0, 10)}.csv`,
    ["Received", "Name", "Company", "Phone", "Email", "Garment type", "Quantity", "Message", "Reference file", "Stage", "Notes"],
    rows.map((r) => [
      r.created_at,
      r.full_name,
      r.company,
      r.phone,
      r.email,
      r.garment_type,
      r.quantity,
      r.message,
      r.reference_file_name,
      statusLabel("enquiry", r.status),
      r.notes,
    ]),
  );
}
