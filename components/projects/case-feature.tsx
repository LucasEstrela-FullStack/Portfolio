import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { casarmt } from "@/content/casarmt";
import { englishCasarmt } from "@/content/project-cases-en";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { localizedProjectPath, type Locale } from "@/lib/localization";

const caseFeatureCopy = {
  "pt-BR": {
    eyebrow: "Case principal · Aplicação em uso",
    title: "CasarMT: da inscrição à entrada no evento",
    source: "Resultados relatados por",
    sourceName: "Nerison Silva no LinkedIn",
    link: "Conhecer o case",
    coverLabel: "Conhecer o case CasarMT",
  },
  en: {
    eyebrow: "Featured case study · Live application",
    title: "CasarMT: from registration to check-in",
    source: "Results reported by",
    sourceName: "Nerison Silva on LinkedIn",
    link: "Read the case study",
    coverLabel: "Read the CasarMT case study",
  },
};

export function CaseFeature({ locale = "pt-BR" }: { locale?: Locale }) {
  const project = locale === "en" ? englishCasarmt : casarmt;
  const copy = caseFeatureCopy[locale];
  const coverPhoto = project.photos[2];
  const casePath = localizedProjectPath("casarmt", locale);

  return (
    <Card className="case-feature">
      <Link href={casePath} aria-label={copy.coverLabel}>
        <Image
          src={coverPhoto.src}
          alt={coverPhoto.alt}
          width={coverPhoto.width}
          height={coverPhoto.height}
          sizes="(max-width: 760px) 90vw, 760px"
          className="case-cover"
        />
      </Link>
      <CardContent className="case-feature-content reveal">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h3>{copy.title}</h3>
        <p>{project.description}</p>
        <dl className="case-results">
          {project.results.map((result) => (
            <div key={result.value}>
              <dt>{result.label}</dt>
              <dd>{result.value}</dd>
            </div>
          ))}
        </dl>
        <p className="case-source">
          {copy.source}{" "}
          <a href={project.source} target="_blank" rel="noreferrer">
            {copy.sourceName}
          </a>
          .
        </p>
        <Button asChild variant="outline">
          <Link href={casePath}>
            {copy.link} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
