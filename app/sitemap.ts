import type { MetadataRoute } from "next";
import { siteUrl, indexable } from "@/lib/site";
import { indexableRoutes } from "@/lib/routes";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || !indexable) return [];
  return indexableRoutes.map((route) => ({
    url: new URL(route, siteUrl).href,
  }));
}
