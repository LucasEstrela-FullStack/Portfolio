import Link from "next/link";
import { ProfilePhoto } from "@/components/profile/profile-photo";
import { Certifications } from "@/components/profile/certifications";
import { PageSchema } from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import { profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Sobre e formação em Engenharia de Software",
  "Conheça Lucas Abreu Estrela, desenvolvedor Full Stack em Cuiabá. Engenharia de Software, desenvolvimento web e mobile, integrações e IA.",
  "/sobre",
);
export default function AboutPage() {
  return (
    <>
      <PageSchema name="Sobre Lucas Estrela" path="/sobre" type="ProfilePage" />
      <PageHeading
        eyebrow="Além do código"
        title="Lucas Estrela"
        description="Soluções web e mobile, integrações e IA nos processos · Engenharia de Software."
      />
      <div className="about-portrait">
        <ProfilePhoto size={180} aboveFold />
      </div>
      <div className="prose">
        <p>
          Sou de Cuiabá, Mato Grosso, e hoje atuo como desenvolvedor Full Stack
          na <Link href="/experiencia">WCOGEO</Link>.
        </p>
        <p>
          Cheguei ao desenvolvimento pela robótica e pelo suporte a sistemas
          empresariais. Programar robôs, investigar falhas no ERP e conectar
          APIs me ensinou a olhar para o fluxo completo: o que a pessoa precisa,
          como os dados circulam e o que precisa continuar funcionando depois da
          entrega.
        </p>
        <h2>Web, mobile, integrações e IA</h2>
        <p>
          Como desenvolvedor Full Stack, conecto interfaces em React e Next.js a
          APIs em Node.js e bancos de dados. No mobile, uso React Native e Expo.
          Nos sistemas empresariais, trabalho com SQL, TOTVS Protheus e
          integrações entre sistemas.
        </p>
        <p>
          Nos meus projetos, a IA entra em etapas específicas do processo. No{" "}
          <Link href="/projetos/neurohook">NeuroHook</Link>, ela analisa
          payloads de webhooks e gera handlers em TypeScript. No{" "}
          <Link href="/projetos/streakfit">StreakFiT</Link>, monta planos de
          treino; no NewsFlow AI, coleta, classifica e resume notícias. Também
          faço experimentos de visão computacional com Python e PyTorch.
        </p>
        <p>
          Organizo o trabalho com tipagem, validação de dados, versionamento e
          testes. Tenho interesse em arquitetura, observabilidade e automação de
          entregas, temas que também exploro no projeto de microsserviços com
          Node.js, RabbitMQ e OpenTelemetry.
        </p>
        <h2>Formação</h2>
        <div className="education">
          <span className="eyebrow">2026 — 2030 · Em andamento</span>
          <h3>Engenharia de Software</h3>
          <p>UniSenai — Centro Universitário · conclusão prevista para 2030.</p>
        </div>
        <div className="education">
          <span className="eyebrow">2022 — 2024 · Concluído</span>
          <h3>Técnico em Análise e Desenvolvimento de Sistemas</h3>
          <p>Fatec Senai Mato Grosso.</p>
        </div>
        <h2>Robótica e hackathons</h2>
        <p>
          Na FIRST, fui líder de eletrônica e desenvolvedor nas equipes MTech e
          TuiuTech, programando robôs em Java e integrando sensores.
        </p>
        <p>
          Nos hackathons, construí protótipos em equipe e com prazo curto.
          Conquistamos o 2º lugar da NASA Space Apps Cuiabá com o AirMetrics. No
          HackStars Batch #2, desenvolvemos o BioLOG para a logística de
          entregas e malotes de uma farmácia de manipulação. No Hacker Hero
          2026, trabalhei em um protótipo mobile voltado à proteção de crianças
          e adolescentes no ambiente digital. Também participei do AgroPulse, no
          CopernicusLAC Panama Hackathon.
        </p>
        <p>
          Nesses eventos aprendi a ouvir, dividir responsabilidades, receber
          feedback e ajustar o escopo rapidamente.{" "}
          <Link href="/eventos">
            Veja as fotos e os relatos de cada evento.
          </Link>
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
      <Certifications />
    </>
  );
}
