import Link from "next/link";
import { requireAdmin } from "@/lib/admin/session";
import { PAGE_SIZE, cleanSearch, isStorageConfigured, listRecords, statusCounts, type ApplicationRecord } from "@/lib/admin/data";
import { isStatus } from "@/lib/admin/statuses";
import ListControls from "@/components/admin/ListControls";
import Pagination from "@/components/admin/Pagination";
import StatusBadge from "@/components/admin/StatusBadge";
import { DbError, SetupNotice } from "@/components/admin/Notices";
import { timeAgo } from "@/components/admin/format";

export const metadata = { title: "Applications" };

type Search = Promise<{ status?: string; q?: string; page?: string }>;

export default async function ApplicationsPage({ searchParams }: { searchParams: Search }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = isStatus("application", sp.status) ? sp.status : undefined;
  const q = cleanSearch(sp.q) || undefined;
  const page = Number(sp.page) || 1;

  const title = <h1 className="mb-6 text-2xl font-medium tracking-tight sm:text-3xl">Job applications</h1>;
  if (!isStorageConfigured()) return (<>{title}<SetupNotice /></>);

  let list: Awaited<ReturnType<typeof listRecords<ApplicationRecord>>>;
  let counts: Record<string, number>;
  try {
    [list, counts] = await Promise.all([
      listRecords<ApplicationRecord>("application", { status, q, page }),
      statusCounts("application"),
    ]);
  } catch (error) {
    console.error(error);
    return (<>{title}<DbError error={error} /></>);
  }

  return (
    <>
      {title}
      <ListControls kind="application" basePath="/admin/applications" status={status} q={q} counts={counts} />
      <div className="mt-6 rounded-sm border border-line bg-card">
        {list.rows.length === 0 ? (
          <p className="px-5 py-8 text-sm text-fg-muted sm:px-6">
            {q || status ? "No applications match this filter." : "No applications yet. They arrive from the Careers page."}
          </p>
        ) : (
          <ul>
            {list.rows.map((r) => (
              <li key={r.id} className="border-b border-line last:border-0">
                <Link href={`/admin/applications/${r.id}`} className="flex items-start gap-4 px-5 py-4 hover:bg-canvas-2 sm:px-6">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {r.full_name}
                      <span className="font-normal text-fg-muted"> · {r.country}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-fg-muted">
                      {r.role} · {r.experience}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1.5">
                    <StatusBadge kind="application" status={r.status} />
                    <span className="text-xs text-fg-muted">{timeAgo(r.created_at)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-5">
        <Pagination basePath="/admin/applications" page={list.page} total={list.total} pageSize={PAGE_SIZE} params={{ status, q }} />
      </div>
    </>
  );
}
