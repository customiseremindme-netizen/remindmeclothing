import type { SiteImage } from "@/data/content";
import type { GarmentShape } from "@/data/guides";

/**
 * Shapes shared by the product, market and blog pages.
 *
 * Text can carry simple markup:
 *   **bold**            → bold
 *   [label](/fabrics)   → link to a page of this site
 *   [label](https://…)  → link to another site (opens in a new tab)
 */

/** Small diagrams that can be placed in a page (components/figures). */
export type FigureName =
  | "garment-weights"
  | "size-split"
  | "school-plan"
  | "terry-fleece"
  | "bio-wash"
  | "shipping-terms"
  | "route"
  | "measure-points"
  | "print-choice";

export type Block =
  | { type: "p"; text: string; lang?: string }
  | { type: "h2"; text: string; id?: string; lang?: string }
  | { type: "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "note"; title: string; text: string }
  | { type: "figure"; name: FigureName };

export type QA = { q: string; a: string };
export type Source = { label: string; href: string };
export type Visual = { shape: GarmentShape } | { image: SiteImage };

/** A product page (/garments/…, /private-label) or a market page (/export/…, India, Palladam). */
export type Topic = {
  path: string;
  /** Name in the breadcrumb, footer and link cards. */
  label: string;
  /** One line for link cards and the AI summary (/llms.txt). */
  blurb: string;
  /** Pages between Home and this one, for the breadcrumb. */
  trail?: { label: string; href: string }[];
  seo: { title: string; description: string };
  overline: string;
  heading: string;
  /** The short answer, shown first: who, what, where and from how many pieces. */
  intro: string;
  /** Name of the service in search data, e.g. "T-shirt manufacturing". */
  service: string;
  areaServed: string[];
  /** What the enquiry form opens with: a form option or a garment's name. "" = nothing chosen. */
  quote: string;
  visual: Visual;
  glance: { label: string; value: string }[];
  body: Block[];
  faq: QA[];
  /** Paths of related pages. */
  related: string[];
  sources?: Source[];
  /** YYYY-MM-DD: when the text (and any duties or rules in it) was last checked. */
  updated: string;
};

export type Post = {
  slug: string;
  /** Short name for the breadcrumb, footer and links. */
  label: string;
  /** Heading on the page. */
  title: string;
  /** Title in search results (under 60 characters). */
  seoTitle: string;
  description: string;
  category: "Fabric & fit" | "Printing" | "Ordering" | "Export" | "Tiruppur";
  /** YYYY-MM-DD */
  published: string;
  updated: string;
  cover: Visual;
  /** The short answer at the top. */
  answer: string;
  body: Block[];
  faq: QA[];
  /** Paths of related pages. */
  related: string[];
  sources?: Source[];
};
