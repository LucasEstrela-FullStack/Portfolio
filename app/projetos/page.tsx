import { CaseFeature } from "@/components/projects/case-feature";
import { ProjectGrid } from "@/components/projects/project-grid";
import { ItemListSchema, PageSchema } from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import { ProjectCard } from "@/components/projects/project-card";
import {
  projects,
  additionalProjects,
  projectCaseStudies,
} from "@/content/portfolio";
import { casarmt } from "@/content/casarmt";
import { pageMetadata } from "@/lib/metadata";
import { servicePath } from "@/lib/routes";
export const metadata = pageMetadata(
  "Projetos web e mobile",
  "Projetos de Lucas Estrela em desenvolvimento web, mobile, IA, automação e robótica. Conheça o case CasarMT, AirMetrics, NeuroHook e StreakFiT.",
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
            path: `/projetos/${project.slug}`,
          })),
        ]}
      />
      <PageHeading
        eyebrow="Código em prática"
        title="Projetos"
        description="Um case em uso, protótipos criados em hackathons e aplicações web e mobile com código no GitHub."
      />
      <div className="case-feature-section">
        <CaseFeature />
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <section className="profile-section">
        <h2>Mais projetos na prática</h2>
        <p className="section-intro">
          Aplicações, experimentos e estudos de arquitetura com código
          disponível no GitHub.
        </p>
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
