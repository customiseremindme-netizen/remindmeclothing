import type { Metadata } from "next";
import { site } from "@/config/site";

/** Link-preview image shared by every page. */
export const ogImage = {
  url: site.seo.ogImage,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Remind Me: knitted garment manufacturer in Tiruppur. Machinist sewing on the production floor.",
};

/** Per-page title, description, canonical and social preview. Blog posts also pass their dates. */
export function pageMeta(
  title: string,
  description: string,
  path: string,
  article?: { published: string; updated: string },
): Metadata {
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
      images: [ogImage],
      ...(article
        ? { type: "article", publishedTime: article.published, modifiedTime: article.updated, authors: [site.legalName] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
  };
}
