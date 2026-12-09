/**
 * Job application storage (server-side only).
 *
 * With Supabase configured, applications go into the `applications` table
 * and CVs into the private `applications` storage bucket; they appear in
 * the admin dashboard at /admin/applications. Without it, the form only
 * validates and tells the applicant to email their CV instead.
 */
import "server-only";
import { isStorageConfigured, rest, uploadFile } from "@/lib/supabase";
import type { ApplicationFields } from "@/lib/application-validation";

export const APPLICATION_BUCKET = "applications";

export async function storeApplication(a: ApplicationFields, cv: File): Promise<{ mode: "stored" | "demo" }> {
  if (!isStorageConfigured()) return { mode: "demo" };

  const cvPath = await uploadFile(APPLICATION_BUCKET, cv);

  await rest("applications", {
    method: "POST",
    prefer: "return=minimal",
    body: {
      role: a.role,
      full_name: a.fullName,
      email: a.email,
      phone: a.phone,
      country: a.country,
      linkedin: a.linkedin || null,
      experience: a.experience,
      message: a.message,
      cv_file_name: cv.name.slice(0, 200),
      cv_path: cvPath || null,
    },
  });
  return { mode: "stored" };
}
