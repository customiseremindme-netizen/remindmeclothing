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
  location: {
    city: "Tiruppur",
    region: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
    /**
     * Street address, e.g. "12 Example Road, Tiruppur 641601".
     * Leave "" to show only the city. Shown on the site and in search data.
     */
    street: "",
    postalCode: "",
  },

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
   * data. Set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://www.yourdomain.com).
   * Without it, Vercel's production domain for the project is used.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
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
    hours: "Monday – Saturday · 9:00 AM – 7:00 PM",
    /**
     * Google Maps link for the "Get Directions" button.
     * Replace with the exact factory pin link when available.
     */
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Tiruppur%2C%20Tamil%20Nadu%2C%20India",
  },

  /** Our branding & design studio, linked from the Branding section and footer. */
  designPartner: {
    name: "Designing Portal",
    url: "https://designingportal.com",
  },

  social: {
    /** Full profile URLs. Leave "" to hide a link. */
    instagram: "https://www.instagram.com/remindmeclothing/",
    /** Company page, e.g. "https://www.linkedin.com/company/remindmeclothing/". */
    linkedin: "",
  },

  seo: {
    title: "Knitted Garment Manufacturer in Tiruppur, India | Remind Me",
    description:
      "Knitted garment manufacturer in Tiruppur, India: T-shirts, oversized streetwear, babywear, kidswear, uniforms and private-label apparel, made in bulk.",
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
    ogImage: "/images/rm-01-hero-factory-floor.webp",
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

/** Full address line for display, falling back to the city. */
export function addressLine() {
  const { street, city, region, postalCode, country } = site.location;
  const cityLine = [city, postalCode].filter(Boolean).join(" ");
  return [street, cityLine, region, country].filter(Boolean).join(", ");
}

/** Social links that have been filled in, in display order. */
export function socialLinks() {
  return [
    { label: "Instagram", href: site.social.instagram },
    { label: "LinkedIn", href: site.social.linkedin },
  ].filter((link) => link.href);
}
