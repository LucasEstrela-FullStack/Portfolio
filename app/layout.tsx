import type { Metadata } from "next";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/geist-mono/600.css";
import "@fontsource/geist-mono/700.css";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { Footer } from "@/components/layout/footer";
import { profile } from "@/content/portfolio";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const description =
  "Conheça os projetos e a trajetória de Lucas Abreu Estrela, desenvolvedor Full Stack em Cuiabá. Aplicações web e mobile, APIs e integrações.";
export const metadata: Metadata = {
  title: {
    default: "Lucas Estrela | Desenvolvedor Full Stack",
    template: "%s | Lucas Estrela",
  },
  description,
  icons: { icon: "/icon.svg" },
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title: "Lucas Estrela | Desenvolvedor Full Stack",
    description,
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "Lucas Estrela | Desenvolvedor Full Stack",
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    sameAs: [profile.github, profile.linkedin],
    ...(siteUrl ? { url: siteUrl } : {}),
  };
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\u003c"),
          }}
        />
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
      </body>
    </html>
  );
}
