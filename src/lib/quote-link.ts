/** "Hoodies & Sweatshirts" → "hoodies-sweatshirts" */
export const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Link to the enquiry form with a garment already chosen. `garment` is a form option
 * (enquiry.garmentTypes in content.ts) or a garment's name in guides.ts; the contact page knows both.
 * Handy for Instagram too, e.g. /contact?garment=hoodie
 */
export const quoteHref = (garment: string) => `/contact?garment=${slug(garment)}#enquiry`;
