import Link from "next/link";
import { Paperclip } from "lucide-react";
import { requireAdmin } from "@/lib/admin/session";
import { PAGE_SIZE, cleanSearch, isStorageConfigured, listRecords, statusCounts, type EnquiryRecord } from "@/lib/admin/data";
import { isStatus } from "@/lib/admin/statuses";
import ListControls from "@/components/admin/ListControls";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { DbError, SetupNotice } from "@/components/admin/Notices";
import { timeAgo } from "@/components/admin/format";

export const metadata = { title: "Enquiries" };

type Search = Promise<{ status?: string; q?: string; page?: string }>;

export default async function EnquiriesPage({ searchParams }: { searchParams: Search }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = isStatus("enquiry", sp.status) ? sp.status : undefined;
  const q = cleanSearch(sp.q) || undefined;
  const page = Number(sp.page) || 1;

  const title = <h1 className="mb-6 text-2xl font-medium tracking-tight sm:text-3xl">Enquiries</h1>;
  if (!isStorageConfigured()) return (<>{title}<SetupNotice /></>);

  let list: Awaited<ReturnType<typeof listRecords<EnquiryRecord>>>;
  let counts: Record<string, number>;
  try {
    [list, counts] = await Promise.all([listRecords<EnquiryRecord>("enquiry", { status, q, page }), statusCounts("enquiry")]);
  } catch (error) {
    console.error(error);
    return (<>{title}<DbError error={error} /></>);
  }

  return (
    <>
      {title}
      <ListControls kind="enquiry" basePath="/admin/enquiries" status={status} q={q} counts={counts} />
      <div className="mt-6 rounded-sm border border-line bg-card">
        {list.rows.length === 0 ? (
          <p className="px-5 py-8 text-sm text-fg-muted sm:px-6">{q || status ? "No enquiries match this filter." : "No enquiries yet."}</p>
        ) : (
          <ul>
            {list.rows.map((r) => (
              <li key={r.id} className="border-b border-line last:border-0">
                <Link href={`/admin/enquiries/${r.id}`} className="flex items-start gap-4 px-5 py-4 hover:bg-canvas-2 sm:px-6">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {r.full_name}
                      {r.company && <span className="font-normal text-fg-muted"> · {r.company}</span>}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-fg-muted">
                      {r.garment_type} · {r.quantity} pcs · {r.phone}
                    </span>
                    <span className="mt-1 line-clamp-1 text-sm">{r.message}</span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1.5">
                    <StatusBadge kind="enquiry" status={r.status} />
                    <span className="flex items-center gap-1.5 text-xs text-fg-muted">
                      {r.reference_path && <Paperclip size={12} aria-label="Has a reference file" />}
                      {timeAgo(r.created_at)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-5">
        <Pagination basePath="/admin/enquiries" page={list.page} total={list.total} pageSize={PAGE_SIZE} params={{ status, q }} />
      </div>
    </>
  );
}
