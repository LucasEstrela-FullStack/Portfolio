import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import { switchLocalePath, type Locale } from "@/lib/localization";

export function languageUrls(path: string, locale: Locale, origin: string) {
  const portuguese =
    locale === "pt-BR" ? path : switchLocalePath(path, "en", "pt-BR");
  const english =
    locale === "en" ? path : switchLocalePath(path, "pt-BR", "en");
  const defaultUrl = new URL(portuguese, origin).href;
  return {
    "pt-BR": defaultUrl,
    en: new URL(english, origin).href,
    "x-default": defaultUrl,
  };
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  // Páginas com opengraph-image próprio passam o caminho e o texto alternativo.
  socialImage?: { url: string; alt: string },
  locale: Locale = "pt-BR",
): Metadata {
  const fullTitle = title + " | Lucas Estrela";
  const fallbackImage =
    locale === "en"
      ? {
          url: "/en/opengraph-image",
          alt: "Lucas Estrela, full-stack developer in Cuiabá",
        }
      : {
          url: "/opengraph-image",
          alt: "Lucas Estrela — Desenvolvedor Full Stack em Cuiabá",
        };
  const image = { ...(socialImage ?? fallbackImage), width: 1200, height: 630 };
  return {
    title,
    description,
    ...(siteUrl
      ? {
          alternates: {
            canonical: new URL(path, siteUrl).href,
            languages: languageUrls(path, locale, siteUrl),
          },
        }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
      alternateLocale: locale === "en" ? "pt_BR" : "en_US",
      siteName: "Lucas Estrela",
      ...(siteUrl ? { url: new URL(path, siteUrl).href, images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(siteUrl ? { images: [new URL(image.url, siteUrl).href] } : {}),
    },
  };
}
