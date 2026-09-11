import { Reveal } from "@/components/ui/reveal";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Radio, Sprout, MessagesSquare } from "lucide-react";
import type { Project } from "@/content/portfolio";

const projectIcons: Record<string, typeof Radio> = {
  airmetrics: Radio,
  agropulse: Sprout,
  "let-me-ask": MessagesSquare,
};

export function ProjectCard({ project }: { project: Project }) {
  const Icon = projectIcons[project.slug] ?? MessagesSquare;
  const projectPath = project.caseStudy
    ? `/projetos/${project.slug}`
    : project.href;
  return (
    <Reveal interactive>
      <article>
        <Card className="project-card">
          <Link
            href={projectPath}
            {...(!project.caseStudy
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            aria-label={`Conhecer o projeto ${project.name}`}
            className="project-cover-link"
          >
            <div className={`project-cover ${project.slug}`}>
              <div className="cover-grid" aria-hidden="true" />
              <span className="cover-top">{project.category}</span>
              <div className="cover-title">
                <Icon size={36} strokeWidth={1.3} />
                <strong>{project.name}</strong>
              </div>
              <span className="cover-bottom">
                {project.technologies.join(" / ")}
                <ArrowUpRight size={20} />
              </span>
            </div>
          </Link>
          <CardContent className="project-details">
            <span className="eyebrow">{project.category}</span>
            <h2>
              <Link
                href={projectPath}
                {...(!project.caseStudy
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {project.name}
                <ArrowUpRight size={21} />
              </Link>
            </h2>
            <p>{project.description}</p>
            <div className="tags">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </article>
    </Reveal>
  );
}
