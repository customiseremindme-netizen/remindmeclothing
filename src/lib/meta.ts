import type { Metadata } from "next";
import { site } from "@/config/site";

/** Per-page title, description, canonical and social preview. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  // Titles that already name the brand are used as written; others get " | Remind Me".
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.name, type: "website", images: [site.seo.ogImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [site.seo.ogImage] },
  };
}
