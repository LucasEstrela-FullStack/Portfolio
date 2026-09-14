import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { StructuredData } from "@/components/seo/structured-data";
import { siteUrl, indexable } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/geist-mono/600.css";
import "@fontsource/geist-mono/700.css";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { Footer } from "@/components/layout/footer";
import { profile } from "@/content/portfolio";

const description =
  "Lucas Estrela, desenvolvedor Full Stack em Cuiabá. Engenharia de Software, aplicações web e mobile, APIs, integrações, sistemas e IA.";
export const metadata: Metadata = {
  ...pageMetadata("Desenvolvedor Full Stack em Cuiabá", description, "/"),
  title: {
    default: "Lucas Estrela | Desenvolvedor Full Stack em Cuiabá",
    template: "%s | Lucas Estrela",
  },
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  robots: { index: indexable, follow: true },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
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
          name: "UniSenai — Centro Universitário",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Fatec Senai Mato Grosso",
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
          "SQL",
        ],
        sameAs: [profile.github, profile.linkedin],
      },
      ...(siteUrl
        ? [
            {
              "@type": "WebSite",
              "@id": siteUrl + "/#website",
              url: siteUrl,
              name: "Lucas Estrela",
              inLanguage: "pt-BR",
              publisher: { "@id": siteUrl + "/#person" },
            },
          ]
        : []),
    ],
  };
  return (
    <html lang="pt-BR">
      <body>
        <StructuredData data={identity} />
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Sidebar />
        <div className="main-shell">
          <main id="conteudo" tabIndex={-1} className="page-content">
            {children}
          </main>
          <Footer />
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
