"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, CircleCheck, LoaderCircle, Mail, Paperclip, Send, X } from "lucide-react";
import Overline from "@/components/ui/Overline";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { enquiry } from "@/data/content";
import { site, isPlaceholder, phoneHref, emailHref, whatsappHref } from "@/config/site";
import { directLinks } from "@/lib/enquiry-message";
import { scrollToTarget } from "@/lib/lenis";
import { ACCEPT_ATTR, readFields, validateEnquiry, type EnquiryFields, type FieldErrors } from "@/lib/validation";
import { ErrorText, Field, fieldAria } from "@/components/ui/FormField";

type Status = "idle" | "sending" | "stored" | "demo" | "error";

/** What /contact?garment=<slug> fills in for the visitor. */
export type EnquiryPreset = { slug: string; garmentType: string; style?: string };

export default function EnquiryForm({ presets = [] }: { presets?: EnquiryPreset[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [fileName, setFileName] = useState("");
  const [attempted, setAttempted] = useState(false);
  /** The last enquiry that passed the checks, for the WhatsApp and email buttons. */
  const [sent, setSent] = useState<{ fields: EnquiryFields; hasFile: boolean } | null>(null);
  const done = status === "stored" || status === "demo";

  // Arriving from a garment card: choose that garment, without touching anything already filled in.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get("garment");
    const preset = wanted && presets.find((p) => p.slug === wanted);
    const form = formRef.current;
    if (!preset || !form) return;
    const type = form.elements.namedItem("garmentType") as HTMLSelectElement;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    if (!type.value) type.value = preset.garmentType;
    if (preset.style && !message.value) message.value = `Style: ${preset.style}\n`;
  }, [presets]);

  // The result replaces a much taller form, so bring it into view and move the focus to it.
  useEffect(() => {
    const result = resultRef.current;
    if (!done || !result) return;
    result.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    scrollToTarget(result);
  }, [done]);

  const currentFile = () => {
    const input = formRef.current?.elements.namedItem("reference") as HTMLInputElement | null;
    return input?.files?.[0] ?? null;
  };

  const check = () => {
    const data = new FormData(formRef.current!);
    const next = validateEnquiry(readFields(data), currentFile());
    setErrors(next);
    return next;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    setServerError("");
    const found = check();
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setSent({ fields: readFields(new FormData(formRef.current!)), hasFile: !!currentFile() });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: new FormData(formRef.current!) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        // Clear the form only once the enquiry is safely stored.
        if (json.mode === "stored") {
          formRef.current?.reset();
          setFileName("");
          setAttempted(false);
        }
        setStatus(json.mode === "stored" ? "stored" : "demo");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerError(json.error || "Please check the highlighted fields and try again.");
      setStatus("error");
    } catch {
      setServerError("Network problem — please try again, or contact us directly.");
      setStatus("error");
    }
  };

  const backToForm = () => {
    setStatus("idle");
    setErrors({});
    scrollToTarget("#enquiry");
  };

  const wa = whatsappHref();
  const waExternal = wa.startsWith("http");

  return (
    <section
      id="enquiry"
      data-nav-theme="light"
      aria-labelledby="enquiry-title"
      className="bg-canvas py-24 text-fg sm:py-32 lg:py-40"
    >
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Overline>{enquiry.overline}</Overline>
          <h2 id="enquiry-title" data-reveal="lines" className="heading-lg mt-6 lg:text-[clamp(2.2rem,3.6vw,3.4rem)]">
            {enquiry.heading}
          </h2>
          <p data-reveal="fade" className="mt-6 max-w-sm text-base leading-relaxed text-fg-muted">
            {enquiry.copy}
          </p>
          <dl data-reveal="fade" className="mt-10 space-y-4 border-t border-line pt-8 text-[15px]">
            <ContactRow label="Phone" value={site.contact.phone} href={phoneHref()} />
            <ContactRow label="WhatsApp" value={isPlaceholder(site.contact.whatsapp) ? site.contact.whatsapp : "Chat with us"} href={whatsappHref()} external />
            <ContactRow label="Email" value={site.contact.email} href={emailHref()} />
          </dl>
          <div data-reveal="fade" className="mt-10">
            <p className="text-sm text-fg-muted">{enquiry.whatsappPrompt}</p>
            <a
              href={waExternal ? wa : "#contact"}
              target={waExternal ? "_blank" : undefined}
              rel={waExternal ? "noopener noreferrer" : undefined}
              className="btn btn-outline mt-3"
            >
              <WhatsAppIcon size={16} />
              {enquiry.whatsappLabel}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div aria-live="polite" className="sr-only">
            {status === "error" ? serverError : ""}
          </div>

          {done && (
            <div ref={resultRef} className="flex min-h-[520px] scroll-mt-28 flex-col justify-center border-t border-line pt-10">
              {status === "stored" ? (
                <>
                  <CircleCheck size={40} strokeWidth={1.3} className="text-accent" aria-hidden="true" />
                  <h3 tabIndex={-1} className="heading-md mt-6 max-w-lg outline-none">
                    {enquiry.success.heading}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-fg-muted">{enquiry.success.copy}</p>
                  <button type="button" onClick={backToForm} className="btn btn-outline mt-10 self-start">
                    Send another enquiry
                  </button>
                </>
              ) : (
                <>
                  <Send size={36} strokeWidth={1.3} className="text-accent" aria-hidden="true" />
                  <h3 tabIndex={-1} className="heading-md mt-6 max-w-lg outline-none">
                    {enquiry.notStored.heading}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-fg-muted">
                    {enquiry.notStored.copy}
                    {sent?.hasFile && ` ${enquiry.direct.file}`}
                  </p>
                  {sent && <DirectButtons fields={sent.fields} className="mt-8" />}
                  <button
                    type="button"
                    onClick={backToForm}
                    className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    {enquiry.notStored.back}
                  </button>
                </>
              )}
            </div>
          )}

          {/* Hidden rather than removed while the result shows, so nothing typed is ever lost */}
          <form
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            onChange={() => attempted && check()}
            className={`relative gap-x-8 gap-y-8 sm:grid-cols-2 ${done ? "hidden" : "grid"}`}
          >
            {/* Honeypot — hidden from people, tempting to bots */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <Field id="fullName" label="Full Name" required error={errors.fullName}>
              <input id="fullName" name="fullName" type="text" autoComplete="name" className="field" {...fieldAria("fullName", errors)} />
            </Field>
            <Field id="company" label="Company / Organisation" optional>
              <input id="company" name="company" type="text" autoComplete="organization" className="field" />
            </Field>
            <Field id="phone" label="Phone Number" required error={errors.phone}>
              <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" {...fieldAria("phone", errors)} />
            </Field>
            <Field id="email" label="Email" optional error={errors.email}>
              <input id="email" name="email" type="email" autoComplete="email" className="field" {...fieldAria("email", errors)} />
            </Field>
            <Field id="garmentType" label="Garment Type" required error={errors.garmentType}>
              <div className="relative">
                <select id="garmentType" name="garmentType" defaultValue="" className="field" {...fieldAria("garmentType", errors)}>
                  <option value="" disabled>
                    Select a garment type
                  </option>
                  {enquiry.garmentTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted" />
              </div>
            </Field>
            <Field id="quantity" label="Estimated Quantity" required error={errors.quantity}>
              <div className="relative">
                <select id="quantity" name="quantity" defaultValue="" className="field" {...fieldAria("quantity", errors)}>
                  <option value="" disabled>
                    Select a quantity
                  </option>
                  {enquiry.quantities.map((q) => (
                    <option key={q}>{q}</option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted" />
              </div>
            </Field>
            <Field id="message" label="Requirement / Message" required error={errors.message} wide>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Garment, fabric, branding, sizes, timeline…"
                className="field placeholder:text-fg-muted/70"
                {...fieldAria("message", errors)}
              />
            </Field>

            <div className="sm:col-span-2">
              <span className="field-label" id="reference-label">
                Upload Reference <span className="normal-case tracking-normal">(optional)</span>
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <label
                  htmlFor="reference"
                  className="btn btn-outline cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
                >
                  <Paperclip size={16} aria-hidden="true" />
                  {fileName ? "Change file" : "Choose file"}
                  <input
                    id="reference"
                    name="reference"
                    type="file"
                    accept={ACCEPT_ATTR}
                    className="sr-only"
                    aria-labelledby="reference-label"
                    aria-describedby="reference-hint reference-error"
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
                        const input = formRef.current?.elements.namedItem("reference") as HTMLInputElement;
                        input.value = "";
                        setFileName("");
                        if (attempted) check();
                      }}
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </span>
                ) : (
                  <span id="reference-hint" className="text-sm text-fg-muted">
                    JPG, PNG, WEBP or PDF · max 4 MB
                  </span>
                )}
              </div>
              <ErrorText id="reference-error" error={errors.reference} />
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
                    {enquiry.submitLabel}
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
            {status === "error" && serverError && (
              <div className="sm:col-span-2">
                <p className="text-sm text-error">{serverError}</p>
                {sent && Object.keys(errors).length === 0 && (
                  <>
                    <p className="mt-6 text-sm text-fg-muted">
                      {enquiry.direct.onError}
                      {sent.hasFile && ` ${enquiry.direct.file}`}
                    </p>
                    <DirectButtons fields={sent.fields} className="mt-3" />
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- small helpers ---------- */

/** WhatsApp and email buttons with the visitor's enquiry already written out. */
function DirectButtons({ fields, className = "" }: { fields: EnquiryFields; className?: string }) {
  const { whatsapp, email } = directLinks(fields);
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <WhatsAppIcon size={17} />
          {enquiry.direct.whatsapp}
        </a>
      )}
      {email && (
        <a href={email} className="btn btn-outline">
          <Mail size={16} aria-hidden="true" />
          {enquiry.direct.email}
        </a>
      )}
    </div>
  );
}

function ContactRow({ label, value, href, external }: { label: string; value: string; href: string; external?: boolean }) {
  const isExternal = external && href.startsWith("http");
  return (
    <div className="flex items-baseline justify-between gap-6">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-fg-muted">{label}</dt>
      <dd>
        <a
          href={href}
          className="link-underline"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {value}
        </a>
      </dd>
    </div>
  );
}
