import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ProfilePhoto } from "@/components/profile/profile-photo";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";
import { localizedPath, type Locale } from "@/lib/localization";

const heroCopy = {
  "pt-BR": {
    location: profile.location,
    role: "Dev full stack",
    focus: "com foco em integrações, automação e IA aplicada",
    description:
      "Desenvolvo sites, aplicativos e sistemas. Gosto de acompanhar o fluxo inteiro, da interface que a pessoa usa aos dados que circulam entre os sistemas.",
    projects: "Ver projetos em destaque",
    contact: "Conversar sobre um projeto",
    services: "Conheça meus serviços de desenvolvimento web e mobile",
  },
  en: {
    location: "Cuiabá, MT · Brazil",
    role: "Full-stack developer",
    focus: "focused on integrations, automation, and applied AI",
    description:
      "I build web and mobile applications and like working through the whole flow, from the interface people use to the data moving between systems.",
    projects: "View featured projects",
    contact: "Talk about a project",
    services: "Explore my development services",
  },
};

export function HomeHero({
  locale,
  featuredId,
}: {
  locale: Locale;
  featuredId: string;
}) {
  const copy = heroCopy[locale];
  return (
    <header className="hero">
      <div className="hero-portrait">
        <ProfilePhoto
          aboveFold
          alt={locale === "en" ? "Portrait of Lucas Estrela" : undefined}
        />
      </div>
      <p className="eyebrow">
        <span className="status-dot" aria-hidden="true" /> {copy.location}
      </p>
      <h1>{profile.shortName}</h1>
      <p className="hero-role">
        <strong>{copy.role}</strong> {copy.focus}
      </p>
      <p className="hero-description">{copy.description}</p>
      <div className="hero-actions">
        <Button asChild>
          <a href={`#${featuredId}`}>
            {copy.projects} <ArrowDown aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="outline" className="border-muted-foreground">
          <Link href={localizedPath("contact", locale)}>
            {copy.contact} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <p className="hero-description">
        <Link href={localizedPath("services", locale)}>{copy.services}</Link>
      </p>
    </header>
  );
}
