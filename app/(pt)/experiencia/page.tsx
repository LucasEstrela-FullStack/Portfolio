import { PageSchema } from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import { experience, profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { servicePath } from "@/lib/routes";
export const metadata = pageMetadata(
  "Experiência em desenvolvimento de software",
  "Experiência de Lucas Estrela como desenvolvedor Full Stack na WCOGEO, analista de sistemas, suporte a TOTVS Protheus e robótica na FIRST.",
  "/experiencia",
);
export default function ExperiencePage() {
  return (
    <>
      <PageSchema
        name="Experiência profissional de Lucas Estrela"
        path="/experiencia"
        type="WebPage"
      />
      <PageHeading
        eyebrow="Trajetória"
        title="Experiência"
        description="Da robótica e do suporte a ERP ao desenvolvimento Full Stack: onde trabalhei e o que fiz em cada função."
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
      <p className="section-intro">
        <a className="inline-link" href={profile.lattes}>
          Consultar trajetória acadêmica e profissional no Lattes
        </a>
      </p>
      <p className="section-intro">
        Essa experiência orienta meu trabalho com{" "}
        <Link href={servicePath}>
          soluções web, mobile e análise de sistemas
        </Link>
        .
      </p>
    </>
  );
}
import Link from "next/link";
