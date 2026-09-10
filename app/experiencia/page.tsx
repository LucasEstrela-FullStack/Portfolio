import { PageHeading } from "@/components/ui/page-heading";
import { experience } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Experiência",
  "Trajetória de Lucas Estrela em desenvolvimento Full Stack, sistemas empresariais e robótica.",
  "/experiencia",
);
export default function ExperiencePage() {
  return (
    <>
      <PageHeading
        eyebrow="Trajetória"
        title="Experiência"
        description="De sistemas empresariais a aplicações web. O que aprendi construindo com outras pessoas."
      />
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.title}>
            <span className="timeline-point" />
            <p className="eyebrow">{job.period}</p>
            <h2>{job.title}</h2>
            <p>{job.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
