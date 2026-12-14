import Image from "next/image";
import Link from "next/link";
import { casarmt } from "@/content/casarmt";
import {
  PageSchema,
  PortfolioWorkSchema,
} from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { servicePath } from "@/lib/routes";

export const metadata = pageMetadata(
  "Case CasarMT: inscrições e QR Code",
  "Case de Lucas Estrela e Nerison Silva: inscrição e validação por QR Code no CasarMT. Conheça o fluxo da solução e os resultados relatados no evento.",
  casarmt.path,
  {
    url: "/projetos/casarmt/opengraph-image",
    alt: "Case CasarMT: inscrição e validação por QR Code",
  },
);
export default function CasarMTPage() {
  return (
    <>
      <PageSchema
        name="Case CasarMT"
        path={casarmt.path}
        parents={[{ name: "Projetos", path: "/projetos" }]}
      />
      <PortfolioWorkSchema
        name={casarmt.name}
        description={casarmt.description}
        path={casarmt.path}
        source={casarmt.source}
        contributors={["Nerison Silva"]}
      />
      <PageHeading
        eyebrow="Case de sucesso · Desenvolvimento em parceria"
        title="CasarMT"
        description={casarmt.description}
      />
      <dl className="case-results">
        {casarmt.results.map((result) => (
          <div key={result.value}>
            <dt>{result.label}</dt>
            <dd>{result.value}</dd>
          </div>
        ))}
      </dl>
      <p className="case-source">
        Resultados do relato público de{" "}
        <a href={casarmt.source} target="_blank" rel="noreferrer">
          Nerison Silva
        </a>{" "}
        sobre a edição de 12 de abril. O fluxo de acesso informado não
        representa uma contagem de usuários únicos ou vendas.
      </p>
      <div className="prose">
        <h2>O problema na operação</h2>
        <p>
          O plantão de vendas CasarMT precisava melhorar a inscrição e a
          validação dos participantes. Segundo o relato da parceria, o processo
          das edições anteriores consumia vários minutos por registro. A
          oportunidade era tornar essa etapa mais ágil e organizada para a
          equipe e para quem chegava ao evento.
        </p>
        <h2>Minha participação</h2>
        <p>
          Participei do desenvolvimento do sistema em parceria com Nerison
          Silva. A solução conectou a inscrição à leitura de QR Code para apoiar
          a validação dos participantes. O projeto foi aplicado à operação do
          evento, com a confiança das sócias do CasarMT.
        </p>
        <h2>Como a solução funciona</h2>
        <p>A estrutura funcional reúne três etapas do atendimento:</p>
        <ol className="case-flow">
          <li>
            <strong>Inscrição.</strong> O participante acessa a experiência
            digital do CasarMT e realiza sua inscrição no evento.
          </li>
          <li>
            <strong>Leitura do QR Code.</strong> A operação utiliza o código
            para apoiar a identificação da inscrição.
          </li>
          <li>
            <strong>Validação e registro.</strong> A equipe confirma o
            participante e registra seu acesso, agilizando a entrada.
          </li>
        </ol>
        <h2>O que tornou este case um sucesso</h2>
        <p>
          O resultado central foi a melhoria de uma tarefa real da operação.
          Nerison relata que registros antes realizados em minutos passaram a
          acontecer em segundos, tornando o processo mais prático e organizado.
          A publicação também informa um fluxo de acesso superior a 1.500 em
          menos de um mês.
        </p>
        <p>
          Para mim, este projeto representa a conexão entre desenvolvimento de
          software e uma necessidade concreta: construir em parceria, colocar a
          solução em uso e facilitar o trabalho de quem está atendendo o
          público.
        </p>
        <h2>Registros do projeto</h2>
        <p>
          Interface e fotos compartilhadas na publicação de Nerison Silva sobre
          o CasarMT.
        </p>
      </div>
      <div className="event-gallery">
        {casarmt.photos.map((photo) => (
          <figure key={photo.src}>
            <a
              href={photo.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ampliar: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 600px) 90vw, 370px"
              />
            </a>
            <figcaption>{photo.alt}</figcaption>
          </figure>
        ))}
      </div>
      <div className="project-actions">
        <Button asChild variant="outline">
          <a href={casarmt.source} target="_blank" rel="noreferrer">
            Ler o relato da parceria
          </a>
        </Button>
        <Button asChild>
          <Link href={servicePath}>Conhecer minhas soluções</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/contato">Conversar sobre um projeto</Link>
        </Button>
      </div>
    </>
  );
}
