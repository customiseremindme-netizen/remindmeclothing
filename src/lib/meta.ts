import type { Metadata } from "next";
import { site } from "@/config/site";

/** Social preview image shared by every page (2000 × 1131). */
export const ogImage = {
  url: site.seo.ogImage,
  width: 2000,
  height: 1131,
  alt: "Remind Me knitted garment production floor in Tiruppur",
};

/** Per-page title, description, canonical and social preview. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  // Titles that already name the brand are used as written; others get " | Remind Me Clothing",
  // because "Remind Me" alone is too common a phrase to be found as a brand.
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.legalName}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.legalName,
      locale: "en_IN",
      type: "website",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [site.seo.ogImage] },
  };
}
