import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const PAGES = ["", "/garments", "/fabrics", "/printing", "/moq-terms", "/process", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
