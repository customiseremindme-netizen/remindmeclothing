import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText, Mail, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { requireAdmin } from "@/lib/admin/session";
import { fileLink, getRecord, isStorageConfigured, type ApplicationRecord } from "@/lib/admin/data";
import { saveRecord } from "@/app/admin/actions";
import RecordForm from "@/components/admin/RecordForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { DbError, SetupNotice } from "@/components/admin/Notices";
import { digits, formatDateTime, isPlainEmail } from "@/components/admin/format";

export const metadata = { title: "Application" };

/** Only https LinkedIn links are shown as links (they were validated on submit too). */
const safeLinkedIn = (url: string | null) => (url && /^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(url) ? url : null);

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  if (!isStorageConfigured()) return <SetupNotice />;
  const { id } = await params;

  let record: ApplicationRecord | null;
  let cv: string | null = null;
  try {
    record = await getRecord<ApplicationRecord>("application", id);
    if (record) cv = await fileLink("application", record.cv_path);
  } catch (error) {
    console.error(error);
    return <DbError error={error} />;
  }
  if (!record) notFound();

  const phone = digits(record.phone);
  const linkedin = safeLinkedIn(record.linkedin);
  const save = saveRecord.bind(null, "application", record.id);

  return (
    <>
      <Link href="/admin/applications" className="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg">
        <ArrowLeft size={15} aria-hidden="true" /> All applications
      </Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">{record.full_name}</h1>
          <p className="mt-1 text-fg-muted">
            {record.role} · {record.country}
          </p>
        </div>
        <StatusBadge kind="application" status={record.status} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {isPlainEmail(record.email) && (
          <a href={`mailto:${record.email}?subject=${encodeURIComponent(`Your application – ${record.role}`)}`} className="btn btn-outline btn-sm">
            <Mail size={15} aria-hidden="true" /> Email
          </a>
        )}
        <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          <WhatsAppIcon size={15} /> WhatsApp
        </a>
        <a href={`tel:+${phone}`} className="btn btn-outline btn-sm">
          <Phone size={15} aria-hidden="true" /> Call
        </a>
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer nofollow" className="btn btn-outline btn-sm">
            <ExternalLink size={15} aria-hidden="true" /> LinkedIn
          </a>
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <section className="rounded-sm border border-line bg-card p-5 sm:p-6 lg:col-span-7" aria-label="Application details">
          <dl className="grid gap-x-6 gap-y-4 text-[15px] sm:grid-cols-2">
            <Item label="Role" value={record.role} />
            <Item label="Experience" value={record.experience} />
            <Item label="Email" value={record.email} />
            <Item label="Phone" value={record.phone} />
            <Item label="Country" value={record.country} />
            <Item label="Received" value={formatDateTime(record.created_at)} />
          </dl>
          <h2 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">About them</h2>
          <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed">{record.message}</p>
          <div className="mt-6 border-t border-line pt-5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">CV</h2>
            {cv ? (
              <>
                <a href={cv} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm mt-3">
                  <FileText size={15} aria-hidden="true" /> {record.cv_file_name ?? "Open CV"}
                </a>
                <p className="mt-2 text-xs text-fg-muted">The link works for 10 minutes; reload the page for a new one.</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-fg-muted">
                {record.cv_file_name ? `${record.cv_file_name} — the upload didn't complete; ask them to email it.` : "No CV attached."}
              </p>
            )}
          </div>
        </section>

        <section className="rounded-sm border border-line bg-card p-5 sm:p-6 lg:col-span-5" aria-label="Stage and notes">
          <RecordForm kind="application" status={record.status} notes={record.notes} action={save} />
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
