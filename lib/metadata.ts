import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  // Páginas com opengraph-image próprio passam o caminho e o texto alternativo.
  socialImage = {
    url: "/opengraph-image",
    alt: "Lucas Estrela — Desenvolvedor Full Stack em Cuiabá",
  },
): Metadata {
  const fullTitle = title + " | Lucas Estrela";
  const image = { ...socialImage, width: 1200, height: 630 };
  return {
    title,
    description,
    ...(siteUrl
      ? { alternates: { canonical: new URL(path, siteUrl).href } }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "pt_BR",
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
