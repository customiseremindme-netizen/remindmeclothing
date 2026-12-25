import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { posts } from "@/data/blog";
import { topics } from "@/data/topics";

/** Pages without a date of their own. Product, market and blog pages add themselves below, with theirs. */
const PAGES = ["", "/garments", "/fabrics", "/printing", "/moq-terms", "/process", "/faq", "/blog", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ path })),
    ...topics.map((t) => ({ path: t.path, lastModified: t.updated })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.updated })),
  ].map(({ path, ...rest }) => ({ url: `${site.url}${path}`, ...rest }));
}
