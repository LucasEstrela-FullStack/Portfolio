import { ProfilePhoto } from "@/components/profile/profile-photo";
import { ProjectGrid } from "@/components/projects/project-grid";
import { PageSchema } from "@/components/seo/structured-data";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GitBranch, Code2 } from "lucide-react";
import { profile, additionalProjects } from "@/content/portfolio";
import { CaseFeature } from "@/components/projects/case-feature";
import { servicePath } from "@/lib/routes";

export default function HomePage() {
  return (
    <>
      <PageSchema
        name="Lucas Estrela — Desenvolvedor Full Stack em Cuiabá"
        path="/"
        type="WebPage"
      />
      <header className="hero">
        <div className="hero-portrait">
          <ProfilePhoto aboveFold />
        </div>
        <p className="eyebrow">
          <span className="status-dot" /> {profile.location}
        </p>
        <h1>
          Olá, eu sou{" "}
          <span className="name-highlight">
            {profile.shortName}
            <span className="selection-corner" />
          </span>
          <span className="hero-role">
            Desenvolvedor{" "}
            <span>
              Full Stack
              <Code2 size={23} aria-hidden="true" />
            </span>{" "}
            em Cuiabá
          </span>
        </h1>
        <p className="hero-description">
          Soluções web e mobile · Integrações · IA nos processos · Engenharia de
          Software
        </p>
        <a
          className="connect-bar"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <span>
            <GitBranch size={17} /> Código, projetos e experimentos
          </span>
          <span className="small-button">
            GitHub <ArrowUpRight size={13} />
          </span>
        </a>
        <p className="hero-description">
          Sou programador e desenvolvedor Full Stack em Cuiabá. Desenvolvo
          soluções web e mobile, crio integrações entre sistemas e coloco IA nos
          processos. Hoje trabalho com interfaces, APIs e sistemas empresariais
          na <Link href="/experiencia">WCOGEO</Link>.
        </p>
        <p className="hero-description">
          Precisa de uma solução web ou mobile para o seu negócio, de um novo
          site ou de melhorias no que já existe? Conheça minhas{" "}
          <Link href={servicePath}>soluções digitais em Cuiabá</Link>.
        </p>
      </header>
      <section aria-labelledby="featured-title">
        <div className="section-title">
          <h2 id="featured-title">Case de sucesso em destaque</h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/projetos">
              Todos os projetos <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <CaseFeature />
      </section>
      <section className="profile-section">
        <h2>Web, IA e integração na prática</h2>
        <ProjectGrid projects={additionalProjects.slice(0, 2)} />
        <Link className="inline-link" href="/sobre#certificacoes">
          Conheça minhas certificações <ArrowRight size={16} />
        </Link>
      </section>
      <Reveal>
        <section className="home-note">
          <span className="eyebrow">Além do trabalho</span>
          <h2>Aprender também é construir junto.</h2>
          <p>
            Da robótica aos hackathons, levo a colaboração para cada projeto.
            Com o AirMetrics, nossa equipe conquistou o 2º lugar no NASA Space
            Apps Challenge Cuiabá 2025.
          </p>
          <Button asChild variant="outline">
            <Link href="/eventos">
              Fotos e experiências em eventos <ArrowRight size={16} />
            </Link>
          </Button>
        </section>
      </Reveal>
    </>
  );
}
