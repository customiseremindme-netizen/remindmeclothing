import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireAdmin } from "@/lib/admin/session";
import { isStorageConfigured, overview, type Overview } from "@/lib/admin/data";
import StatTile from "@/components/admin/StatTile";
import WeeklyChart from "@/components/admin/WeeklyChart";
import BarList from "@/components/admin/BarList";
import StatusBadge from "@/components/admin/StatusBadge";
import { DbError, SetupNotice } from "@/components/admin/Notices";
import { timeAgo } from "@/components/admin/format";

export const metadata = { title: "Overview" };

export default async function OverviewPage() {
  await requireAdmin();
  if (!isStorageConfigured()) {
    return (
      <>
        <PageTitle />
        <SetupNotice />
      </>
    );
  }

  let data: Overview;
  try {
    data = await overview();
  } catch (error) {
    console.error(error);
    return (
      <>
        <PageTitle />
        <DbError error={error} />
      </>
    );
  }

  const e = data.enquiries;
  const s = e.byStatus;
  const inProgress = (s.contacted ?? 0) + (s.quoted ?? 0) + (s.sampling ?? 0);
  const won = s.won ?? 0;
  const change = e.thisMonth - e.lastMonth;

  return (
    <>
      <PageTitle />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile
          label={`Enquiries in ${e.monthLabel}`}
          value={e.thisMonth}
          note={change === 0 ? `Same as ${e.lastMonthLabel}` : `${change > 0 ? "+" : "−"}${Math.abs(change)} vs ${e.lastMonthLabel}`}
          tone={change > 0 ? "up" : change < 0 ? "down" : "muted"}
        />
        <StatTile label="Awaiting reply" value={s.new ?? 0} note="New enquiries" href="/admin/enquiries?status=new" />
        <StatTile label="In progress" value={inProgress} note="Contacted, quoted or sampling" />
        <StatTile
          label="Orders won"
          value={won}
          note={e.total ? `${Math.round((won / e.total) * 100)}% of ${e.total} enquiries` : "No enquiries yet"}
          href="/admin/enquiries?status=won"
        />
      </div>

      {data.applications && (
        <Link
          href="/admin/applications?status=new"
          className="mt-4 flex items-center justify-between gap-4 rounded-sm border border-line bg-card px-5 py-4 text-sm transition-colors hover:border-accent"
        >
          <span>
            <strong className="font-semibold">{data.applications.new}</strong> new job{" "}
            {data.applications.new === 1 ? "application" : "applications"}
            <span className="text-fg-muted"> · {data.applications.total} in total</span>
          </span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}

      <div className="mt-6">
        <WeeklyChart weeks={e.weeks} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <BarList title="By garment type" note="All time" items={e.byGarment} empty="No enquiries yet." />
        <BarList title="By order size" note="All time" items={e.byQuantity} empty="No enquiries yet." />
      </div>

      <section className="mt-6 rounded-sm border border-line bg-card" aria-labelledby="recent-title">
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <h2 id="recent-title" className="font-medium">
            Latest enquiries
          </h2>
          <Link href="/admin/enquiries" className="text-sm text-accent hover:underline">
            See all
          </Link>
        </div>
        {data.recent.length === 0 ? (
          <p className="px-5 py-6 text-sm text-fg-muted sm:px-6">No enquiries yet. They will appear here as soon as someone sends the form.</p>
        ) : (
          <ul>
            {data.recent.map((r) => (
              <li key={r.id} className="border-b border-line last:border-0">
                <Link href={`/admin/enquiries/${r.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-canvas-2 sm:px-6">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {r.full_name}
                      {r.company && <span className="font-normal text-fg-muted"> · {r.company}</span>}
                    </span>
                    <span className="block truncate text-sm text-fg-muted">
                      {r.garment_type} · {r.quantity} pcs · {timeAgo(r.created_at)}
                    </span>
                  </span>
                  <StatusBadge kind="enquiry" status={r.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function PageTitle() {
  return <h1 className="mb-6 text-2xl font-medium tracking-tight sm:text-3xl">Overview</h1>;
}
