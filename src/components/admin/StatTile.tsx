import Link from "next/link";

/** One headline number: label · value · optional note (e.g. change vs last month). */
export default function StatTile({
  label,
  value,
  note,
  tone = "muted",
  href,
}: {
  label: string;
  value: number | string;
  note?: string;
  tone?: "muted" | "up" | "down";
  href?: string;
}) {
  const body = (
    <>
      <p className="text-sm text-fg-muted">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{typeof value === "number" ? value.toLocaleString("en-IN") : value}</p>
      {note && (
        <p className={`mt-1.5 text-sm ${tone === "up" ? "text-success" : tone === "down" ? "text-error" : "text-fg-muted"}`}>{note}</p>
      )}
    </>
  );
  const cls = "block rounded-sm border border-line bg-card p-5";
  return href ? (
    <Link href={href} className={`${cls} transition-colors hover:border-accent`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
