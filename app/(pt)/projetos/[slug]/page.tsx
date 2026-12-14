import { notFound } from "next/navigation";
import { getProjectCaseStudy, projectCaseStudies } from "@/content/portfolio";
import { ProjectCaseDetail } from "@/components/projects/project-case-detail";
import { pageMetadata } from "@/lib/metadata";
import { projectPath } from "@/lib/routes";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projectCaseStudies.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const project = getProjectCaseStudy((await params).slug);
  if (!project) notFound();
  return pageMetadata(
    project.caseStudy.seoTitle,
    project.description,
    projectPath(project.slug),
  );
}
export default async function ProjectPage({ params }: Props) {
  const project = getProjectCaseStudy((await params).slug);
  if (!project) notFound();
  return <ProjectCaseDetail project={project} />;
}
