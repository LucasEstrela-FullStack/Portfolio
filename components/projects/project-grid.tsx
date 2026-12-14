import Link from "next/link";
import { localizedProjectPath, type Locale } from "@/lib/localization";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/content/portfolio";
export function ProjectGrid({
  projects,
  locale = "pt-BR",
}: {
  projects: Project[];
  locale?: Locale;
}) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article key={project.slug}>
          <Card className="compact-project">
            <CardContent>
              <p className="eyebrow">{project.category}</p>
              <h3>
                {project.caseStudy ? (
                  <Link href={localizedProjectPath(project.slug, locale)}>
                    {project.name}
                  </Link>
                ) : project.href.startsWith("/") ? (
                  <Link href={project.href}>{project.name}</Link>
                ) : (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}
              </h3>
              <p>{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </article>
      ))}
    </div>
  );
}
