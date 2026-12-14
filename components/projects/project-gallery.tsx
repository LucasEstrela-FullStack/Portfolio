import Image from "next/image";
import type { ProjectCaseStudy } from "@/content/portfolio";
import type { Locale } from "@/lib/routes";

export function ProjectGallery({
  screenshots,
  source,
  locale = "pt-BR",
}: Required<Pick<ProjectCaseStudy, "screenshots" | "source">> & {
  locale?: Locale;
}) {
  const isEnglish = locale === "en";

  return (
    <section
      className="profile-section"
      aria-labelledby="project-gallery-title"
    >
      <h2 id="project-gallery-title">
        {isEnglish ? "Inside the project" : "Por dentro do projeto"}
      </h2>
      <p className="section-intro">
        {isEnglish ? "Screenshots from the " : "Capturas publicadas no "}
        <a href={source} target="_blank" rel="noreferrer">
          {isEnglish ? "project README" : "README do projeto"}
        </a>
        .
      </p>
      <div className="project-gallery">
        {screenshots.map((shot) => (
          <figure key={shot.src}>
            <a
              href={shot.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`${isEnglish ? "Open screenshot" : "Abrir captura"}: ${shot.alt}`}
            >
              <Image
                {...shot}
                alt={shot.alt}
                sizes={
                  shot.width < shot.height
                    ? "(max-width: 480px) 85vw, 360px"
                    : "(max-width: 760px) 90vw, 900px"
                }
                className={
                  shot.width < shot.height
                    ? "project-screenshot portrait"
                    : "project-screenshot"
                }
              />
            </a>
            <figcaption>{shot.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
