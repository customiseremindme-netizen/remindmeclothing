import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { adminHref } from "./format";

export default function Pagination({
  basePath,
  page,
  total,
  pageSize,
  params,
}: {
  basePath: string;
  page: number;
  total: number;
  pageSize: number;
  params: Record<string, string | undefined>;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  const link = "btn btn-outline btn-sm";
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-4 text-sm">
      <span className="text-fg-muted tabular-nums">
        {from}–{to} of {total}
      </span>
      <span className="flex gap-2">
        {page > 1 ? (
          <Link href={adminHref(basePath, { ...params, page: page - 1 })} className={link} rel="prev">
            <ChevronLeft size={15} aria-hidden="true" /> Newer
          </Link>
        ) : null}
        {page < pages ? (
          <Link href={adminHref(basePath, { ...params, page: page + 1 })} className={link} rel="next">
            Older <ChevronRight size={15} aria-hidden="true" />
          </Link>
        ) : null}
      </span>
    </nav>
  );
}
