/**
 * ============================================================
 *  REMIND ME — BUSINESS DETAILS
 *  Edit this file to change phone, email, WhatsApp, social links,
 *  founder, address, business hours and the website address.
 *  Nothing else needs to be touched for these updates.
 * ============================================================
 */

export const site = {
  name: "Remind Me",
  legalName: "Remind Me Clothing",
  wordmark: "REMIND ME",
  tagline: "Experience the Difference",
  descriptor: "Knitted Garment Manufacturing",
  /**
   * Name, address and phone must match the Google Business Profile exactly.
   * TODO(owner): confirm the exact door/street wording of `street`.
   */
  location: {
    street: "A.S.M Garden, Semmipalayam, Samigoundanpalayam",
    city: "Palladam",
    /** District / knitwear cluster, used in copy ("Palladam, Tiruppur"). */
    area: "Tiruppur",
    region: "Tamil Nadu",
    postalCode: "641662",
    country: "India",
    countryCode: "IN",
    geo: { latitude: 11.0099714, longitude: 77.2258455 },
    /** Google Business Profile (Maps) link. */
    mapsUrl: "https://maps.google.com/?cid=7142405195182214162",
    /** Lazy-loaded map on /contact (no API key needed). */
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Remind%20Me%2C%20Semmipalayam%2C%20Palladam&ll=11.0099714,77.2258455&z=15&output=embed",
  },

  /** Month the business started (schema.org foundingDate). */
  foundingDate: "2022-12",

  /**
   * Founder shown in the About section and in search data.
   * Leave name "" to hide the founder block.
   */
  founder: {
    name: "Surya",
    role: "Founder",
    /** One or two sentences, in the founder's own words if possible. */
    note: "A garment carries a brand's name every day it is worn. We make each one as if it were our own.",
    /** Optional personal LinkedIn profile URL. */
    linkedin: "",
  },

  /**
   * Live website address, used for canonical links, the sitemap and search
   * data. NEXT_PUBLIC_SITE_URL in Vercel wins; production builds otherwise use
   * https://www.remindmeclothing.com, previews their own Vercel address.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_ENV === "production" && "https://www.remindmeclothing.com") ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    "http://localhost:3000"
  ).replace(/\/$/, ""),

  contact: {
    /** Phone as shown on the site, e.g. "+91 98765 43210". */
    phone: "+91 96009 08127",
    /** WhatsApp number in international format, digits only, e.g. "919876543210". */
    whatsapp: "919600908127",
    /** Default message pre-filled when someone opens WhatsApp. */
    whatsappMessage: "Hello Remind Me, I have a garment manufacturing requirement.",
    email: "info@remindmeclothing.com",
    /**
     * Opening hours — must match Google. Google shows closing at 8 PM.
     * TODO(owner): confirm the days and the opening time (9 AM is from the old site).
     */
    hours: "Monday – Saturday · 9:00 AM – 8:00 PM",
    openingHours: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
    /** "Get Directions" opens the Google Business Profile. */
    directionsUrl: "https://maps.google.com/?cid=7142405195182214162",
  },

  /** Our branding & design studio, linked from the Branding section and footer. */
  designPartner: {
    name: "Designing Portal",
    url: "https://www.designingportal.com/",
  },

  social: {
    /** Full profile URLs. Leave "" to hide a link. */
    instagram: "https://www.instagram.com/remindmeclothing/",
    /** Company page, e.g. "https://www.linkedin.com/company/remindmeclothing/". TODO(owner): add when it exists. */
    linkedin: "",
  },

  seo: {
    title: "Knitted Garment Manufacturer in Tiruppur | Remind Me Clothing",
    description:
      "Knitted garment manufacturer in Tiruppur (Tirupur), India: T-shirts, oversized streetwear, babywear, kidswear, uniforms and private-label apparel, made in bulk.",
    keywords: [
      "knitted garment manufacturer Tiruppur",
      "garment manufacturer in Tiruppur",
      "T-shirt manufacturer Tiruppur",
      "oversized T-shirt manufacturer",
      "streetwear manufacturer India",
      "babywear manufacturer Tiruppur",
      "kidswear manufacturer",
      "corporate uniform manufacturer Tiruppur",
      "private label clothing manufacturer",
      "bulk garment manufacturing",
    ],
    /** Picture shown when a page is shared on WhatsApp, LinkedIn, etc. Exactly 1200 × 630, JPG or PNG, under 300 KB. */
    ogImage: "/images/rm-share-1200x630.jpg",
  },
} as const;

/* ---------- Helpers (no need to edit below) ---------- */

/** True while a value is still a "[ADD …]" placeholder. */
export const isPlaceholder = (value: string) => !value || /^\[ADD /.test(value);

/** WhatsApp chat link, or the enquiry section while the number is not set. */
export function whatsappHref() {
  const { whatsapp, whatsappMessage } = site.contact;
  if (isPlaceholder(whatsapp)) return "/contact";
  return `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;
}

export function phoneHref() {
  const { phone } = site.contact;
  return isPlaceholder(phone) ? "/contact" : `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function emailHref() {
  const { email } = site.contact;
  return isPlaceholder(email) ? "/contact" : `mailto:${email}`;
}

/** Address exactly as on Google: "Street, City, Region Postcode, Country". */
export function addressLine() {
  const { street, city, region, postalCode, country } = site.location;
  return [street, city, [region, postalCode].filter(Boolean).join(" "), country].filter(Boolean).join(", ");
}

/** Plain WhatsApp chat link (no pre-filled text), e.g. https://wa.me/919600908127 */
export const whatsappPlainHref = () => `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`;

/** Social links that have been filled in, in display order. */
export function socialLinks() {
  return [
    { label: "Instagram", href: site.social.instagram },
    { label: "LinkedIn", href: site.social.linkedin },
  ].filter((link) => link.href);
}
