import type { MetadataRoute } from "next";
import { siteUrl, indexable } from "@/lib/site";
import { getIndexableRoutes, locales } from "@/lib/routes";
import { projectCaseStudies } from "@/content/portfolio";
import { languageUrls } from "@/lib/metadata";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || !indexable) return [];
  const origin = siteUrl;
  return locales.flatMap((locale) =>
    getIndexableRoutes(projectCaseStudies, locale).map((route) => ({
      url: new URL(route, origin).href,
      alternates: { languages: languageUrls(route, locale, origin) },
    })),
  );
}
