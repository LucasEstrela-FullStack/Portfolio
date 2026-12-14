import { HomeHero } from "@/components/profile/home-hero";
import { ProjectGrid } from "@/components/projects/project-grid";
import { PageSchema } from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects, profile } from "@/content/portfolio";
import { CaseFeature } from "@/components/projects/case-feature";
import { pageMetadata } from "@/lib/metadata";

const featuredId = "projetos-em-destaque";
const homeTitle = "Desenvolvedor full stack em Cuiabá, MT";
const homeDescription = `${profile.name}, desenvolvedor full stack em Cuiabá, MT. Crio sites, aplicativos e sistemas web, integro APIs e automatizo processos.`;

export const metadata = {
  ...pageMetadata(homeTitle, homeDescription, "/"),
  title: { absolute: `${homeTitle} | Lucas Estrela` },
};

export default function HomePage() {
  return (
    <>
      <PageSchema
        name={`Lucas Estrela — ${homeTitle}`}
        path="/"
        type="WebPage"
      />
      <HomeHero locale="pt-BR" featuredId={featuredId} />
      <section aria-labelledby={featuredId}>
        <div className="section-title">
          <h2 id={featuredId} tabIndex={-1}>
            Projetos em destaque
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/projetos">
              Todos os projetos <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <CaseFeature />
        <ProjectGrid projects={featuredProjects} />
      </section>
      <Link className="inline-link" href="/sobre#certificacoes">
        Conheça minhas certificações <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <section className="home-note reveal">
        <span className="eyebrow">Além do trabalho</span>
        <h2>Hackathons e robótica</h2>
        <p>
          Com o AirMetrics, nossa equipe conquistou o <strong>2º lugar</strong>{" "}
          no NASA Space Apps Challenge Cuiabá 2025.
        </p>
        <Button asChild variant="outline">
          <Link href="/eventos">
            Fotos e experiências em eventos{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </>
  );
}
