import type { Metadata } from "next";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: path } }
      : {}),
    openGraph: {
      title: `${title} | Lucas Estrela`,
      description,
      type: "website",
      locale: "pt_BR",
    },
  };
}
