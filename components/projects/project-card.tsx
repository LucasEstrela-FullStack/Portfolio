import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Radio, Sprout, MessagesSquare } from "lucide-react";
import type { Project } from "@/content/portfolio";

const projectIcons = {
  airmetrics: Radio,
  agropulse: Sprout,
  "let-me-ask": MessagesSquare,
};

export function ProjectCard({ project }: { project: Project }) {
  const Icon = projectIcons[project.slug];
  return (
    <Reveal interactive>
      <article>
        <Card className="project-card">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver ${project.name} no GitHub`}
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
          </a>
          <CardContent className="project-details">
            <span className="eyebrow">{project.category}</span>
            <h2>
              <a href={project.href} target="_blank" rel="noreferrer">
                {project.name}
                <ArrowUpRight size={21} />
              </a>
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
