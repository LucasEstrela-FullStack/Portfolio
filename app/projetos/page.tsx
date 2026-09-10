import { PageHeading } from "@/components/ui/page-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Projetos",
  "Projetos web e mobile de Lucas Estrela: AirMetrics, AgroPulse e Let Me Ask.",
  "/projetos",
);
export default function ProjectsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Código em prática"
        title="Projetos"
        description="Uma seleção do que venho construindo. Cada projeto, um problema diferente para resolver."
      />
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
