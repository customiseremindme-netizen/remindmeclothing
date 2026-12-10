/** Job application validation — shared by the careers form (browser) and /api/apply (server). */
import { careers } from "@/data/careers";

export const CV_MAX_BYTES = 4 * 1024 * 1024; // Vercel request limit is ~4.5 MB
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const CV_ACCEPT = ".pdf,.doc,.docx";

export type ApplicationFields = {
  role: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  linkedin: string;
  experience: string;
  message: string;
  consent: string;
};

export type ApplicationErrors = Partial<Record<keyof ApplicationFields | "cv", string>>;

const LIMITS: Record<keyof ApplicationFields, number> = {
  role: 120,
  fullName: 120,
  email: 160,
  phone: 30,
  country: 80,
  linkedin: 300,
  experience: 40,
  message: 3000,
  consent: 10,
};

/** Roles a visitor can apply for: every open role plus a general application. */
export const applyRoles = () => [...careers.roles.filter((r) => r.open).map((r) => r.title), careers.form.generalRole];

export function readApplication(form: FormData): ApplicationFields {
  const get = (k: keyof ApplicationFields) => String(form.get(k) ?? "").trim().slice(0, LIMITS[k]);
  return {
    role: get("role"),
    fullName: get("fullName"),
    email: get("email"),
    phone: get("phone"),
    country: get("country"),
    linkedin: get("linkedin"),
    experience: get("experience"),
    message: get("message"),
    consent: get("consent"),
  };
}

export function validateApplication(f: ApplicationFields, cv?: File | null): ApplicationErrors {
  const errors: ApplicationErrors = {};
  if (!applyRoles().includes(f.role)) errors.role = "Please choose a role.";
  if (f.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!/^[A-Za-z0-9._+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(f.email)) errors.email = "Please enter a valid email address.";
  const digits = f.phone.replace(/\D/g, "");
  if (!f.phone) errors.phone = "Please enter a phone number with country code.";
  else if (digits.length < 8 || digits.length > 15 || !/^[\d\s+()-]+$/.test(f.phone))
    errors.phone = "Please enter a valid phone number with country code.";
  if (f.country.length < 2) errors.country = "Please enter the country you work from.";
  if (f.linkedin && !/^https:\/\/([a-z0-9-]+\.)*linkedin\.com\/\S+$/i.test(f.linkedin))
    errors.linkedin = "Please paste the full link to your LinkedIn profile (https://…linkedin.com/…).";
  if (!careers.form.experience.includes(f.experience)) errors.experience = "Please choose your experience.";
  if (f.message.length < 30) errors.message = "Tell us a little about your market and experience (at least 30 characters).";
  if (f.consent !== "yes") errors.consent = "Please tick the box so we can store your application.";
  if (!cv || cv.size === 0) errors.cv = "Please attach your CV.";
  else if (!CV_TYPES.includes(cv.type)) errors.cv = "Please upload your CV as a PDF or Word file.";
  else if (cv.size > CV_MAX_BYTES) errors.cv = "File is too large — maximum 4 MB.";
  return errors;
}
