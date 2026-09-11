import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectCaseStudy, projectCaseStudies } from "@/content/portfolio";
import { PageHeading } from "@/components/ui/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PageSchema,
  PortfolioWorkSchema,
} from "@/components/seo/structured-data";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projectCaseStudies.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const project = getProjectCaseStudy((await params).slug);
  if (!project) notFound();
  return pageMetadata(
    project.caseStudy.seoTitle,
    project.description,
    `/projetos/${project.slug}`,
  );
}
export default async function ProjectPage({ params }: Props) {
  const project = getProjectCaseStudy((await params).slug);
  if (!project) notFound();
  const { caseStudy } = project;
  return (
    <>
      <PageSchema
        name={project.name}
        path={`/projetos/${project.slug}`}
        parents={[{ name: "Projetos", path: "/projetos" }]}
      />
      <PortfolioWorkSchema
        name={project.name}
        description={project.description}
        path={`/projetos/${project.slug}`}
        source={caseStudy.source}
        technologies={project.technologies}
      />
      <PageHeading
        eyebrow={project.category}
        title={project.name}
        description={project.description}
      />
      <div className="tags">
        {project.technologies.map((technology) => (
          <Badge key={technology} variant="outline">
            {technology}
          </Badge>
        ))}
      </div>
      <section className="profile-section">
        <h2>A proposta</h2>
        <p className="section-intro">{caseStudy.context}</p>
        <h2>Como o projeto se organiza</h2>
        <p className="section-intro">{caseStudy.implementation}</p>
      </section>
      <div className="project-actions">
        <Button asChild variant="outline">
          <a href={project.href} target="_blank" rel="noreferrer">
            {caseStudy.frontend ? "Código do back-end" : "Ver código no GitHub"}
          </a>
        </Button>
        {caseStudy.frontend && (
          <Button asChild variant="outline">
            <a href={caseStudy.frontend} target="_blank" rel="noreferrer">
              Código do front-end
            </a>
          </Button>
        )}
        <Button asChild variant="ghost">
          <Link href="/projetos">Todos os projetos</Link>
        </Button>
      </div>
      <ProjectGallery
        screenshots={caseStudy.screenshots}
        source={caseStudy.source}
      />
    </>
  );
}
