/** Pipeline stages shown in the admin dashboard. Must match the check constraints in docs/supabase-setup.sql. */

export const ENQUIRY_STATUSES = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "quoted", label: "Quoted" },
  { id: "sampling", label: "Sampling" },
  { id: "won", label: "Order won" },
  { id: "lost", label: "Lost" },
] as const;

export const APPLICATION_STATUSES = [
  { id: "new", label: "New" },
  { id: "shortlisted", label: "Shortlisted" },
  { id: "interview", label: "Interview" },
  { id: "hired", label: "Hired" },
  { id: "rejected", label: "Not selected" },
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number]["id"];
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number]["id"];
export type RecordKind = "enquiry" | "application";

export const statusesFor = (kind: RecordKind) => (kind === "enquiry" ? ENQUIRY_STATUSES : APPLICATION_STATUSES);

export const isStatus = (kind: RecordKind, value: unknown): value is string =>
  typeof value === "string" && statusesFor(kind).some((s) => s.id === value);

export const statusLabel = (kind: RecordKind, id: string) => statusesFor(kind).find((s) => s.id === id)?.label ?? id;

/** Badge colours by stage: new stands out, done-good is green, closed is muted. */
export function statusTone(id: string) {
  if (id === "new") return "bg-accent text-on-accent";
  if (id === "won" || id === "hired") return "bg-success/15 text-success";
  if (id === "lost" || id === "rejected") return "bg-canvas-2 text-fg-muted";
  return "bg-accent/12 text-accent";
}
