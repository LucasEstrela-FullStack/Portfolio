import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { casarmt } from "@/content/casarmt";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

export function CaseFeature() {
  return (
    <Reveal>
      <Card className="case-feature">
        <Link href={casarmt.path} aria-label="Conhecer o case CasarMT">
          <Image
            src={casarmt.photos[2].src}
            alt={casarmt.photos[2].alt}
            width={800}
            height={533}
            sizes="(max-width: 760px) 90vw, 760px"
            className="case-cover"
          />
        </Link>
        <CardContent className="case-feature-content">
          <span className="eyebrow">Case principal · Aplicação em uso</span>
          <h2>CasarMT: da inscrição à entrada no evento</h2>
          <p>{casarmt.description}</p>
          <dl className="case-results">
            {casarmt.results.map((result) => (
              <div key={result.value}>
                <dt>{result.label}</dt>
                <dd>{result.value}</dd>
              </div>
            ))}
          </dl>
          <p className="case-source">
            Resultados relatados por{" "}
            <a href={casarmt.source} target="_blank" rel="noreferrer">
              Nerison Silva no LinkedIn
            </a>
            .
          </p>
          <Button asChild variant="outline">
            <Link href={casarmt.path}>
              Conhecer o case <ArrowRight size={16} />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </Reveal>
  );
}
