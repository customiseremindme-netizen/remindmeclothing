import { guidePages } from "@/data/guides";
import { posts } from "@/data/blog";
import { topics } from "@/data/topics";

/** A page as shown on link cards. */
export type PageCard = { href: string; label: string; blurb: string; kind: string };

const kindOf = (path: string) => (path.startsWith("/garments/") || path === "/private-label" ? "What we make" : "For buyers");

const cards = new Map<string, PageCard>(
  [
    ...guidePages.map((g) => ({ href: g.href, label: g.label, blurb: g.blurb, kind: "Guide" })),
    ...topics.map((t) => ({ href: t.path, label: t.label, blurb: t.blurb, kind: kindOf(t.path) })),
    ...posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.label, blurb: p.description, kind: "Article" })),
    { href: "/faq", label: "Questions & answers", blurb: "Short answers on ordering, samples, fabric, printing, payment and export.", kind: "Guide" },
    { href: "/blog", label: "Blog", blurb: "Practical guides for people who order garments.", kind: "Guide" },
    { href: "/process", label: "Production & quality", blurb: "How bulk production, inspection and dispatch work.", kind: "Company" },
    { href: "/contact", label: "Contact", blurb: "Enquiry form, phone, WhatsApp, email and map.", kind: "Company" },
  ].map((c) => [c.href, c]),
);

/** The card of a page. A wrong address in a data file stops the build, so a dead link can't go live. */
export function card(path: string): PageCard {
  const found = cards.get(path);
  if (!found) throw new Error(`No page at ${path}. Check the "related" lists in src/data.`);
  return found;
}
