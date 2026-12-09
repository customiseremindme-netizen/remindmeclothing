import { statusLabel, statusTone, type RecordKind } from "@/lib/admin/statuses";

export default function StatusBadge({ kind, status }: { kind: RecordKind; status: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusTone(status)}`}>
      {statusLabel(kind, status)}
    </span>
  );
}
