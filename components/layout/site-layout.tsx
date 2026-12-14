import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { StructuredData } from "@/components/seo/structured-data";
import { siteUrl, indexable } from "@/lib/site";
import type { Metadata } from "next";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/geist-mono/600.css";
import "@fontsource/geist-mono/700.css";
import "../../app/globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { educationInstitutions, profile } from "@/content/portfolio";
import { ThemeBoot } from "@/components/theme/theme-boot";
import type { Locale } from "@/lib/localization";

export const siteMetadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  robots: { index: indexable, follow: true },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export function SiteLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const identity = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        ...(siteUrl
          ? {
              "@id": siteUrl + "/#person",
              url: siteUrl,
              image: new URL("/images/lucas-estrela.jpg", siteUrl).href,
            }
          : {}),
        name: profile.name,
        alternateName: profile.shortName,
        jobTitle: profile.role,
        affiliation: {
          "@type": "EducationalOrganization",
          name: educationInstitutions.current,
          alternateName: "UniSenai",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: educationInstitutions.technical,
          alternateName: "Fatec Senai MT",
        },
        hasOccupation: [
          { "@type": "Occupation", name: "Programador" },
          { "@type": "Occupation", name: "Desenvolvedor Full Stack" },
          { "@type": "Occupation", name: "Analista de Sistemas" },
          { "@type": "Occupation", name: "Desenvolvedor Web" },
          { "@type": "Occupation", name: "Desenvolvedor Mobile" },
        ],
        email: profile.email,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cuiabá",
          addressRegion: "MT",
          addressCountry: "BR",
        },
        worksFor: { "@type": "Organization", name: "WCOGEO" },
        knowsAbout: [
          "Desenvolvimento web",
          "Desenvolvimento mobile",
          "Análise de sistemas",
          "Engenharia de Software",
          "Full Stack Development",
          "React",
          "Next.js",
          "React Native",
          "APIs REST",
          "Automação de processos",
          "Inteligência artificial aplicada",
          "Geração aumentada por recuperação (RAG)",
          "SQL",
        ],
        sameAs: [profile.github, profile.linkedin, profile.lattes],
      },
      ...(siteUrl
        ? [
            {
              "@type": "WebSite",
              "@id": siteUrl + "/#website",
              url: siteUrl,
              name: "Lucas Estrela",
              inLanguage: ["pt-BR", "en"],
              publisher: { "@id": siteUrl + "/#person" },
            },
          ]
        : []),
    ],
  };
  return (
    <html lang={locale} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- Apply the saved theme before the body can paint. */}
      <head>
        <ThemeBoot />
      </head>
      <body>
        <StructuredData data={identity} />
        <a className="skip-link" href="#conteudo">
          {locale === "en" ? "Skip to content" : "Pular para o conteúdo"}
        </a>
        <div className="main-shell">
          <SiteHeader locale={locale} />
          <Sidebar locale={locale} />
          <main id="conteudo" tabIndex={-1} className="page-content">
            {children}
          </main>
          <Footer locale={locale} />
        </div>
        {process.env.VERCEL_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
