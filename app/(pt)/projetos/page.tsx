import { CaseFeature } from "@/components/projects/case-feature";
import { ProjectGrid } from "@/components/projects/project-grid";
import { ItemListSchema, PageSchema } from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import {
  additionalProjects,
  eventProjects,
  featuredProjects,
  projectCaseStudies,
} from "@/content/portfolio";
import { casarmt } from "@/content/casarmt";
import { pageMetadata } from "@/lib/metadata";
import { projectPath, servicePath } from "@/lib/routes";
export const metadata = pageMetadata(
  "Projetos de software, IA e robótica",
  "Conheça os projetos de Lucas Estrela em desenvolvimento de software, pesquisa com IA e hackathons, incluindo CasarMT, ADIA e AirMetrics.",
  "/projetos",
);
export default function ProjectsPage() {
  return (
    <>
      <PageSchema
        name="Projetos de Lucas Estrela"
        path="/projetos"
        type="CollectionPage"
      />
      <ItemListSchema
        name="Estudos de caso de Lucas Estrela"
        items={[
          { name: casarmt.name, path: casarmt.path },
          ...projectCaseStudies.map((project) => ({
            name: project.name,
            path: projectPath(project.slug),
          })),
        ]}
      />
      <PageHeading
        eyebrow="Código em prática"
        title="Projetos"
        description="Aplicações em uso, pesquisa com IA, experimentos de engenharia e projetos desenvolvidos em equipe."
      />
      <nav className="event-index" aria-label="Seções de projetos">
        <a href="#projetos-em-destaque">Em destaque</a>
        <a href="#hackathons-e-robotica">Hackathons e robótica</a>
        <a href="#projetos-de-engenharia">Aplicações e engenharia</a>
      </nav>
      <section
        className="profile-section"
        aria-labelledby="projetos-em-destaque"
      >
        <h2 id="projetos-em-destaque" tabIndex={-1}>
          Projetos em destaque
        </h2>
        <CaseFeature />
        <ProjectGrid projects={featuredProjects} />
      </section>
      <section
        className="profile-section"
        aria-labelledby="hackathons-e-robotica"
      >
        <h2 id="hackathons-e-robotica" tabIndex={-1}>
          Hackathons e robótica
        </h2>
        <ProjectGrid projects={eventProjects} />
      </section>
      <section
        className="profile-section"
        aria-labelledby="projetos-de-engenharia"
      >
        <h2 id="projetos-de-engenharia" tabIndex={-1}>
          Aplicações e engenharia
        </h2>
        <ProjectGrid projects={additionalProjects} />
        <p className="section-intro">
          Tem uma ideia ou um problema parecido? Conheça minhas{" "}
          <Link href={servicePath}>
            soluções de desenvolvimento web e mobile
          </Link>
          .
        </p>
      </section>
    </>
  );
}
import Link from "next/link";
