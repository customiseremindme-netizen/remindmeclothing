/**
 * Enquiry storage (server-side only).
 *
 * - If SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set, enquiries are
 *   inserted into the `enquiries` table (and reference files uploaded to the
 *   private `enquiry-references` storage bucket). They then appear in the
 *   admin dashboard at /admin.
 * - Otherwise the site runs in demo mode: the form is validated but nothing
 *   is stored, and the visitor is told so.
 */
import "server-only";
import { isStorageConfigured, rest, uploadFile } from "@/lib/supabase";

export { isStorageConfigured };

export type Enquiry = {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  garmentType: string;
  quantity: string;
  message: string;
  referenceFileName?: string;
};

export type StoreResult = { mode: "stored" | "demo" };

export const ENQUIRY_BUCKET = "enquiry-references";

export async function storeEnquiry(enquiry: Enquiry, file?: File | null): Promise<StoreResult> {
  if (!isStorageConfigured()) return { mode: "demo" };

  const referencePath = file ? await uploadFile(ENQUIRY_BUCKET, file) : undefined;

  await rest("enquiries", {
    method: "POST",
    prefer: "return=minimal",
    body: {
      full_name: enquiry.fullName,
      company: enquiry.company || null,
      phone: enquiry.phone,
      email: enquiry.email || null,
      garment_type: enquiry.garmentType,
      quantity: enquiry.quantity,
      message: enquiry.message,
      reference_file_name: enquiry.referenceFileName || null,
      reference_path: referencePath || null,
    },
  });
  return { mode: "stored" };
}
