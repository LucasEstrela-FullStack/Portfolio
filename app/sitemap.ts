import type { MetadataRoute } from "next";
import { navigation } from "@/content/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  return site
    ? navigation.map(({ href }) => ({ url: new URL(href, site).toString() }))
    : [];
}
