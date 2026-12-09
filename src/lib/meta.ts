import type { Metadata } from "next";
import { site } from "@/config/site";

/** Per-page title, description, canonical and social preview. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.name, type: "website", images: [site.seo.ogImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [site.seo.ogImage] },
  };
}
