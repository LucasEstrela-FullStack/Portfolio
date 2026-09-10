import { PageHeading } from "@/components/ui/page-heading";
import { profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Sobre",
  "Conheça Lucas Abreu Estrela, desenvolvedor de Cuiabá e estudante de Engenharia de Software na Fatec Senai.",
  "/sobre",
);
export default function AboutPage() {
  return (
    <>
      <PageHeading
        eyebrow="Além do código"
        title="Lucas Estrela"
        description="Desenvolvedor, estudante e alguém que aprende colocando a mão na massa."
      />
      <div className="prose">
        <p>
          Sou de Cuiabá, Mato Grosso. Minha trajetória passa por robótica,
          suporte a sistemas empresariais e desenvolvimento web e mobile. Hoje
          atuo como desenvolvedor Full Stack na WCOGEO.
        </p>
        <p>
          Gosto de trabalhar perto do problema: entender uma regra de negócio,
          investigar uma falha e transformar o que aprendi em uma solução que
          faça sentido para quem vai usá-la.
        </p>
        <h2>Formação</h2>
        <div className="education">
          <span className="eyebrow">2026 — 2029 · Em andamento</span>
          <h3>Engenharia de Software</h3>
          <p>Fatec Senai Mato Grosso · conclusão prevista para 2029.</p>
        </div>
        <div className="education">
          <span className="eyebrow">2022 — 2024 · Concluído</span>
          <h3>Técnico em Análise e Desenvolvimento de Sistemas</h3>
          <p>Fatec Senai Mato Grosso.</p>
        </div>
        <h2>Construir em equipe</h2>
        <p>
          Na FIRST, trabalhei com Java, sensores e eletrônica nas equipes MTech
          e TuiuTech. Nos hackathons, participei de projetos como AirMetrics,
          AgroPulse e BioLOG, explorando desafios de meio ambiente e logística.
        </p>
        <p>
          No NASA Space Apps Challenge, nossa equipe conquistou o segundo lugar.
          São experiências que me ensinaram a ouvir, testar ideias e dividir
          responsabilidades.
        </p>
        <a
          className="inline-link"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          Minha trajetória no LinkedIn ↗
        </a>
      </div>
    </>
  );
}
