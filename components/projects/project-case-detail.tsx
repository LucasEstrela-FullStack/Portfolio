import Link from "next/link";
import type { ProjectWithCaseStudy } from "@/content/portfolio";
import {
  PageSchema,
  PortfolioWorkSchema,
} from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";
import { ProjectGallery } from "@/components/projects/project-gallery";
import {
  localizedPath,
  localizedProjectPath,
  switchLocalePath,
  type Locale,
} from "@/lib/routes";

const labels = {
  "pt-BR": {
    projects: "Projetos",
    context: "A proposta",
    implementation: "Como o projeto se organiza",
    contribution: "Minha contribuição",
    status: "Estado do projeto",
    backend: "Código do back-end",
    frontend: "Código do front-end",
    github: "Ver código no GitHub",
    allProjects: "Todos os projetos",
  },
  en: {
    projects: "Projects",
    context: "The idea",
    implementation: "How it works",
    contribution: "My contribution",
    status: "Project status",
    backend: "Back-end code",
    frontend: "Front-end code",
    github: "View code on GitHub",
    allProjects: "All projects",
  },
};

export function ProjectCaseDetail({
  project,
  locale = "pt-BR",
}: {
  project: ProjectWithCaseStudy;
  locale?: Locale;
}) {
  const { caseStudy } = project;
  const copy = labels[locale];
  const path = localizedProjectPath(project.slug, locale);
  const projects = localizedPath("projects", locale);
  const related = caseStudy.related;
  let relatedHref = related?.href;

  if (locale === "en" && relatedHref?.startsWith("/")) {
    const [pathname, fragment] = relatedHref.split("#");
    relatedHref = switchLocalePath(pathname, "pt-BR", locale);
    if (fragment) relatedHref += "#" + fragment;
  }

  return (
    <>
      <PageSchema
        name={project.name}
        path={path}
        parents={[{ name: copy.projects, path: projects }]}
        locale={locale}
      />
      <PortfolioWorkSchema
        name={project.name}
        description={project.description}
        path={path}
        source={caseStudy.source}
        technologies={project.technologies}
        locale={locale}
      />
      <PageHeading
        eyebrow={project.category}
        title={project.name}
        description={project.description}
      />
      <div className="tags">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      <section className="profile-section">
        <h2>{copy.context}</h2>
        <p className="section-intro">{caseStudy.context}</p>
        <h2>{copy.implementation}</h2>
        <p className="section-intro">{caseStudy.implementation}</p>
        {caseStudy.contribution && (
          <>
            <h2>{copy.contribution}</h2>
            <p className="section-intro">{caseStudy.contribution}</p>
          </>
        )}
        {caseStudy.example && (
          <>
            <h2>{caseStudy.example.title}</h2>
            {caseStudy.example.measurements && (
              <dl className="case-measurements">
                {caseStudy.example.measurements.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="section-intro">{caseStudy.example.description}</p>
          </>
        )}
        {caseStudy.status && (
          <>
            <h2>{copy.status}</h2>
            <p className="section-intro">{caseStudy.status}</p>
          </>
        )}
      </section>
      <div className="project-actions">
        <Button asChild variant="outline">
          <a href={project.href} target="_blank" rel="noreferrer">
            {caseStudy.frontend ? copy.backend : copy.github}
          </a>
        </Button>
        {caseStudy.frontend && (
          <Button asChild variant="outline">
            <a href={caseStudy.frontend} target="_blank" rel="noreferrer">
              {copy.frontend}
            </a>
          </Button>
        )}
        {related && relatedHref && (
          <Button asChild variant="outline">
            <Link href={relatedHref}>{related.label}</Link>
          </Button>
        )}
        <Button asChild variant="ghost">
          <Link href={projects}>{copy.allProjects}</Link>
        </Button>
      </div>
      {caseStudy.screenshots && (
        <ProjectGallery
          screenshots={caseStudy.screenshots}
          source={caseStudy.source}
          locale={locale}
        />
      )}
    </>
  );
}
