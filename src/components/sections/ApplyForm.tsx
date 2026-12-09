"use client";

import { useRef, useState } from "react";
import { ArrowRight, ChevronDown, CircleCheck, LoaderCircle, Paperclip, X } from "lucide-react";
import { careers } from "@/data/careers";
import {
  CV_ACCEPT,
  applyRoles,
  readApplication,
  validateApplication,
  type ApplicationErrors,
} from "@/lib/application-validation";
import { ErrorText, Field, fieldAria } from "@/components/ui/FormField";

type Status = "idle" | "sending" | "stored" | "demo" | "error";

/** Online job application with CV upload; posts to /api/apply. */
export default function ApplyForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [serverError, setServerError] = useState("");
  const [fileName, setFileName] = useState("");
  const [attempted, setAttempted] = useState(false);
  const roles = applyRoles();
  const { form: copy } = careers;

  const cvFile = () => (formRef.current?.elements.namedItem("cv") as HTMLInputElement | null)?.files?.[0] ?? null;

  const check = () => {
    const next = validateApplication(readApplication(new FormData(formRef.current!)), cvFile());
    setErrors(next);
    return next;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    setServerError("");
    const firstInvalid = Object.keys(check())[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/apply", { method: "POST", body: new FormData(formRef.current!) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus(json.mode === "stored" ? "stored" : "demo");
        formRef.current?.reset();
        setFileName("");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerError(json.error || "Please check the highlighted fields and try again.");
      setStatus("error");
    } catch {
      setServerError("Network problem — please try again, or email your CV instead.");
      setStatus("error");
    }
  };

  const done = status === "stored" || status === "demo";
  const message = status === "stored" ? copy.success : copy.demoSuccess;

  return (
    <div>
      <div aria-live="polite" className="sr-only">
        {done ? message.heading : status === "error" ? serverError : ""}
      </div>

      {done ? (
        <div className="flex min-h-[420px] flex-col justify-center border-t border-line pt-10">
          <CircleCheck size={40} strokeWidth={1.3} className="text-accent" aria-hidden="true" />
          <p className="heading-md mt-6 max-w-lg">{message.heading}</p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-fg-muted">{message.copy}</p>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setErrors({});
              setAttempted(false);
            }}
            className="btn btn-outline mt-10 self-start"
          >
            Send another application
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          onChange={() => attempted && check()}
          className="relative grid gap-x-8 gap-y-8 sm:grid-cols-2"
          aria-label="Job application"
        >
          {/* Honeypot — hidden from people, tempting to bots */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="apply-website">Website</label>
            <input id="apply-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <Field id="role" label="Role" required error={errors.role}>
            <div className="relative">
              <select id="role" name="role" defaultValue={roles[0]} className="field" {...fieldAria("role", errors)}>
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted" />
            </div>
          </Field>
          <Field id="fullName" label="Full Name" required error={errors.fullName}>
            <input id="fullName" name="fullName" type="text" autoComplete="name" className="field" {...fieldAria("fullName", errors)} />
          </Field>
          <Field id="email" label="Email" required error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" className="field" {...fieldAria("email", errors)} />
          </Field>
          <Field id="phone" label="Phone / WhatsApp" required error={errors.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+44 7700 900123"
              className="field placeholder:text-fg-muted/70"
              {...fieldAria("phone", errors)}
            />
          </Field>
          <Field id="country" label="Country You Work From" required error={errors.country}>
            <input id="country" name="country" type="text" autoComplete="country-name" className="field" {...fieldAria("country", errors)} />
          </Field>
          <Field id="experience" label="Sales Experience" required error={errors.experience}>
            <div className="relative">
              <select id="experience" name="experience" defaultValue="" className="field" {...fieldAria("experience", errors)}>
                <option value="" disabled>
                  Select
                </option>
                {copy.experience.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted" />
            </div>
          </Field>
          <Field id="linkedin" label="LinkedIn Profile" optional error={errors.linkedin} wide>
            <input
              id="linkedin"
              name="linkedin"
              type="url"
              inputMode="url"
              placeholder="https://www.linkedin.com/in/…"
              className="field placeholder:text-fg-muted/70"
              {...fieldAria("linkedin", errors)}
            />
          </Field>
          <Field id="message" label="About You" required error={errors.message} wide>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder={copy.messagePlaceholder}
              className="field placeholder:text-fg-muted/70"
              {...fieldAria("message", errors)}
            />
          </Field>

          <div className="sm:col-span-2">
            <span className="field-label" id="cv-label">
              CV<span aria-hidden="true"> *</span>
              <span className="sr-only"> (required)</span>
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <label
                htmlFor="cv"
                className="btn btn-outline cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
              >
                <Paperclip size={16} aria-hidden="true" />
                {fileName ? "Change file" : "Attach CV"}
                <input
                  id="cv"
                  name="cv"
                  type="file"
                  accept={CV_ACCEPT}
                  className="sr-only"
                  aria-labelledby="cv-label"
                  aria-describedby="cv-hint cv-error"
                  aria-invalid={errors.cv ? true : undefined}
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                />
              </label>
              {fileName ? (
                <span className="flex items-center gap-2 text-sm">
                  <span className="max-w-[220px] truncate">{fileName}</span>
                  <button
                    type="button"
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-canvas-2"
                    aria-label="Remove file"
                    onClick={() => {
                      const input = formRef.current?.elements.namedItem("cv") as HTMLInputElement;
                      input.value = "";
                      setFileName("");
                      if (attempted) check();
                    }}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </span>
              ) : (
                <span id="cv-hint" className="text-sm text-fg-muted">
                  PDF or Word · max 4 MB
                </span>
              )}
            </div>
            <ErrorText id="cv-error" error={errors.cv} />
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
              <input
                type="checkbox"
                name="consent"
                value="yes"
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
                {...fieldAria("consent", errors)}
              />
              <span>{copy.consent}</span>
            </label>
            <ErrorText id="consent-error" error={errors.consent} />
          </div>

          <div className="flex flex-col gap-4 border-t border-line pt-8 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-fg-muted">
              <span aria-hidden="true">*</span> Required fields
            </p>
            <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-70">
              {status === "sending" ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending…
                </>
              ) : (
                <>
                  {copy.submitLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          {status === "error" && serverError && (
            <p role="alert" className="text-sm text-error sm:col-span-2">
              {serverError}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
