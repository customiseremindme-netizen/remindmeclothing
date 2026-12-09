import Link from "next/link";
import { Download, Search } from "lucide-react";
import { statusesFor, type RecordKind } from "@/lib/admin/statuses";
import { adminHref } from "./format";

/** Stage tabs with counts, a search box and the CSV download — all plain links and a GET form. */
export default function ListControls({
  kind,
  basePath,
  status,
  q,
  counts,
}: {
  kind: RecordKind;
  basePath: string;
  status?: string;
  q?: string;
  counts: Record<string, number>;
}) {
  const total = Object.values(counts).reduce((s, n) => s + n, 0);
  const tabs = [{ id: "", label: "All", count: total }, ...statusesFor(kind).map((s) => ({ id: s.id, label: s.label, count: counts[s.id] ?? 0 }))];
  return (
    <div className="space-y-4">
      <nav aria-label="Filter by stage" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto pb-1">
        {tabs.map((t) => {
          const on = (status ?? "") === t.id;
          return (
            <Link
              key={t.id || "all"}
              href={adminHref(basePath, { status: t.id || undefined, q })}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                on ? "border-fg bg-fg text-canvas" : "border-line text-fg-muted hover:border-fg/40 hover:text-fg"
              }`}
            >
              {t.label}
              <span className={`tabular-nums ${on ? "" : "text-fg-muted"}`}>{t.count}</span>
            </Link>
          );
        })}
      </nav>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form action={basePath} method="get" role="search" className="flex w-full max-w-md items-center gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <label htmlFor="q" className="sr-only">
            Search
          </label>
          <div className="relative flex-1">
            <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted" />
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Search name, company, phone, message…"
              maxLength={60}
              className="h-10 w-full rounded-full border border-line bg-card pl-9 pr-4 text-sm outline-none placeholder:text-fg-muted/80 focus:border-accent"
            />
          </div>
          <button type="submit" className="btn btn-outline btn-sm">
            Search
          </button>
        </form>
        <a href={adminHref(`${basePath}/export`, { status, q })} className="btn btn-outline btn-sm self-start" download>
          <Download size={15} aria-hidden="true" />
          Download CSV
        </a>
      </div>
    </div>
  );
}
