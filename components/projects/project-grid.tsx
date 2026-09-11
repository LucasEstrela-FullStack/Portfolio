import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/content/portfolio";
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article key={project.slug}>
          <Card className="compact-project">
            <CardContent>
              <p className="eyebrow">{project.category}</p>
              <h3>
                {project.caseStudy ? (
                  <Link href={`/projetos/${project.slug}`}>{project.name}</Link>
                ) : (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}
              </h3>
              <p>{project.description}</p>
              {project.caseStudy && (
                <Link
                  className="project-detail-link"
                  href={`/projetos/${project.slug}`}
                >
                  Conhecer o projeto{" "}
                  <span className="sr-only">{project.name}</span> →
                </Link>
              )}
              <div className="tags">
                {project.technologies.map((technology) => (
                  <Badge key={technology} variant="outline">
                    {technology}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </article>
      ))}
    </div>
  );
}
