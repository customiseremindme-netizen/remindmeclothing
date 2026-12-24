/**
 * Turns what a visitor typed into a ready-to-send WhatsApp message or email,
 * for when the form itself can't deliver it (no database connected, or a network problem).
 */
import { emailHref, isPlaceholder, site, whatsappPlainHref } from "@/config/site";
import type { EnquiryFields } from "@/lib/validation";

/** Some phones refuse very long links, so a long message is shortened to fit. */
const MAX_ENCODED = 1800;

function build(f: EnquiryFields, message: string) {
  return [
    `Hello ${site.name}, I have a garment enquiry.`,
    "",
    `Name: ${f.fullName}`,
    ...(f.company ? [`Company: ${f.company}`] : []),
    `Phone: ${f.phone}`,
    ...(f.email ? [`Email: ${f.email}`] : []),
    `Garment: ${f.garmentType}`,
    `Quantity: ${f.quantity} pcs`,
    "",
    message,
  ].join("\n");
}

/** The message as link text. Counts whole characters, so Tamil text and emoji are never cut in half. */
function encoded(f: EnquiryFields) {
  const chars = Array.from(f.message);
  let text = encodeURIComponent(build(f, f.message));
  for (let keep = chars.length; text.length > MAX_ENCODED && keep > 0; ) {
    keep = Math.max(0, Math.floor(keep * 0.85) - 1);
    text = encodeURIComponent(build(f, chars.slice(0, keep).join("").trimEnd() + "…"));
  }
  return text;
}

/** WhatsApp chat and email with the enquiry already written. A channel that isn't set up yet is null. */
export function directLinks(f: EnquiryFields): { whatsapp: string | null; email: string | null } {
  let text = "";
  try {
    text = encoded(f);
  } catch {
    /* broken characters in the input: open the chat without the text */
  }
  const subject = encodeURIComponent(`Garment enquiry – ${f.garmentType} – ${f.fullName}`.replace(/[\uD800-\uDFFF]/g, ""));
  return {
    whatsapp: isPlaceholder(site.contact.whatsapp) ? null : `${whatsappPlainHref()}${text && `?text=${text}`}`,
    email: isPlaceholder(site.contact.email) ? null : `${emailHref()}?subject=${subject}${text && `&body=${text.replace(/%0A/g, "%0D%0A")}`}`,
  };
}
