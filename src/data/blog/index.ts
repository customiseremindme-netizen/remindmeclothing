import type { Block, Post } from "@/data/types";
import { plainText } from "@/lib/inline";
import { exportPosts } from "@/data/blog/export-tiruppur";
import { fabricPosts } from "@/data/blog/fabric";
import { orderingPosts } from "@/data/blog/ordering";

/** Text at the top of /blog. */
export const blogPage = {
  overline: "BLOG",
  heading: "Practical Guides for People Who Order Clothes.",
  intro:
    "How to choose fabric, plan sizes, compare print methods, prepare a tech pack and import from India. Written by the Remind Me Clothing team in Palladam, Tiruppur, for brands, schools and companies that have garments made.",
  seo: {
    title: "Garment Ordering Blog: Fabric, MOQ, Export | Remind Me",
    description:
      "Guides from a Tiruppur garment manufacturer: T-shirt GSM, MOQ and size ratios, DTF or screen printing, tech packs, starting a brand and importing from India.",
  },
};

/**
 * Every article, in the order it is shown on /blog.
 * To add one, copy a post in fabric.ts, ordering.ts or export-tiruppur.ts and give it a new `slug`.
 * It then appears on /blog, in the sitemap and in the AI summary by itself.
 */
const ORDER = [
  "t-shirt-gsm-guide",
  "how-to-start-a-clothing-brand-in-india",
  "dtf-vs-screen-printing-vs-dtg",
  "clothing-moq-size-ratio",
  "custom-t-shirt-cost-factors",
  "tech-pack-checklist",
  "french-terry-vs-fleece",
  "combed-cotton-bio-wash-pre-shrunk",
  "import-garments-from-india",
  "why-tiruppur-knitwear-capital",
  "school-uniform-order-planning",
  "baby-clothes-fabric-guide",
];
const place = (p: Post) => (ORDER.includes(p.slug) ? ORDER.indexOf(p.slug) : -1); // posts not listed come first

export const posts: Post[] = [...fabricPosts, ...orderingPosts, ...exportPosts].sort((a, b) => place(a) - place(b));

export const post = (slug: string) => posts.find((p) => p.slug === slug);

const blockText = (b: Block): string => {
  switch (b.type) {
    case "figure":
      return "";
    case "table":
      return [...b.headers, ...b.rows.flat()].join(" ");
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "note":
      return `${b.title} ${b.text}`;
    default:
      return b.text;
  }
};

export const wordCount = (p: Post) =>
  plainText([p.answer, ...p.body.map(blockText), ...p.faq.flatMap((f) => [f.q, f.a])].join(" ")).split(/\s+/).length;

/** Reading time at about 220 words a minute. */
export const readingMinutes = (p: Post) => Math.max(1, Math.round(wordCount(p) / 220));
