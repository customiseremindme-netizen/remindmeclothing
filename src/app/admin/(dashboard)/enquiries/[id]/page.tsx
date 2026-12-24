import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText, Mail, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { requireAdmin } from "@/lib/admin/session";
import { fileLink, getRecord, isStorageConfigured, type EnquiryRecord } from "@/lib/admin/data";
import { saveRecord } from "@/app/admin/actions";
import RecordForm from "@/components/admin/RecordForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { DbError, SetupNotice } from "@/components/admin/Notices";
import { digits, formatDateTime, isPlainEmail } from "@/components/admin/format";

export const metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  if (!isStorageConfigured()) return <SetupNotice />;
  const { id } = await params;

  let record: EnquiryRecord | null;
  let file: string | null = null;
  try {
    record = await getRecord<EnquiryRecord>("enquiry", id);
    if (record) file = await fileLink("enquiry", record.reference_path);
  } catch (error) {
    console.error(error);
    return <DbError error={error} />;
  }
  if (!record) notFound();

  const phone = digits(record.phone);
  const save = saveRecord.bind(null, "enquiry", record.id);

  return (
    <>
      <Link href="/admin/enquiries" className="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg">
        <ArrowLeft size={15} aria-hidden="true" /> All enquiries
      </Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">{record.full_name}</h1>
          {record.company && <p className="mt-1 text-fg-muted">{record.company}</p>}
        </div>
        <StatusBadge kind="enquiry" status={record.status} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <a href={`tel:+${phone}`} className="btn btn-outline btn-sm">
          <Phone size={15} aria-hidden="true" /> Call
        </a>
        <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          <WhatsAppIcon size={15} /> WhatsApp
        </a>
        {isPlainEmail(record.email) && (
          <a href={`mailto:${record.email}?subject=${encodeURIComponent("Your enquiry with Remind Me")}`} className="btn btn-outline btn-sm">
            <Mail size={15} aria-hidden="true" /> Email
          </a>
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <section className="rounded-sm border border-line bg-card p-5 sm:p-6 lg:col-span-7" aria-label="Enquiry details">
          <dl className="grid gap-x-6 gap-y-4 text-[15px] sm:grid-cols-2">
            <Item label="Garment type" value={record.garment_type} />
            <Item label="Quantity" value={`${record.quantity} pcs`} />
            <Item label="Phone" value={record.phone} />
            <Item label="Email" value={record.email ?? "—"} />
            <Item label="Received" value={formatDateTime(record.created_at)} />
            <Item label="Last updated" value={formatDateTime(record.updated_at)} />
          </dl>
          <h2 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">Requirement</h2>
          <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed">{record.message}</p>
          {record.reference_file_name && (
            <div className="mt-6 border-t border-line pt-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">Reference file</h2>
              {file ? (
                <a href={file} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm mt-3">
                  <FileText size={15} aria-hidden="true" /> {record.reference_file_name}
                </a>
              ) : (
                <p className="mt-2 text-sm text-fg-muted">
                  {record.reference_file_name} — the upload didn&apos;t complete, so ask the customer to send it again.
                </p>
              )}
              {file && <p className="mt-2 text-xs text-fg-muted">The link works for 10 minutes; reload the page for a new one.</p>}
            </div>
          )}
        </section>

        <section className="rounded-sm border border-line bg-card p-5 sm:p-6 lg:col-span-5" aria-label="Stage and notes">
          <RecordForm kind="enquiry" status={record.status} notes={record.notes} action={save} />
        </section>
      </div>
    </>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">{label}</dt>
      <dd className="mt-1 break-words">{value}</dd>
    </div>
  );
}
