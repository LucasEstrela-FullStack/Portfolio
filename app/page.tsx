import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GitBranch, Code2 } from "lucide-react";
import { profile, projects } from "@/content/portfolio";
import { ProjectCard } from "@/components/projects/project-card";

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <p className="eyebrow">
          <span className="status-dot" /> {profile.location}
        </p>
        <h1>
          Olá, eu sou{" "}
          <span className="name-highlight">
            {profile.shortName}
            <span className="selection-corner" />
          </span>
        </h1>
        <p className="hero-role">
          Desenvolvedor{" "}
          <span>
            Full Stack
            <Code2 size={23} aria-hidden="true" />
          </span>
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
          Desenvolvo aplicações web, mobile e integrações. Hoje, construo
          soluções na <Link href="/experiencia">WCOGEO</Link> e estudo
          Engenharia de Software na <Link href="/sobre">Fatec Senai</Link>.
          Gosto de entender o problema, escrever código simples e colocar a
          solução para funcionar.
        </p>
      </header>
      <section aria-labelledby="featured-title">
        <div className="section-title">
          <h2 id="featured-title">Projeto em destaque</h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/projetos">
              Todos os projetos <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <ProjectCard project={projects[0]} />
      </section>
      <Reveal>
        <section className="home-note">
          <span className="eyebrow">Além do trabalho</span>
          <h2>Aprender também é construir junto.</h2>
          <p>
            Da robótica aos hackathons, levo a colaboração para cada projeto. No
            NASA Space Apps, nossa equipe conquistou o segundo lugar.
          </p>
          <Button asChild variant="outline">
            <Link href="/sobre">
              Um pouco sobre mim <ArrowRight size={16} />
            </Link>
          </Button>
        </section>
      </Reveal>
    </>
  );
}
