import Link from "next/link";
import { ProfilePhoto } from "@/components/profile/profile-photo";
import { Certifications } from "@/components/profile/certifications";
import { PageSchema } from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import { educationInstitutions, profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Sobre, formação e Currículo Lattes",
  "Conheça Lucas Abreu Estrela, desenvolvedor full stack em Cuiabá. Veja sua formação em Engenharia de Software, seus projetos e o Currículo Lattes.",
  "/sobre",
);
export default function AboutPage() {
  return (
    <>
      <PageSchema name="Sobre Lucas Estrela" path="/sobre" type="ProfilePage" />
      <PageHeading
        eyebrow="Além do código"
        title={profile.name}
        description="Soluções web e mobile, integrações e IA nos processos · Engenharia de Software."
      />
      <div className="about-portrait">
        <ProfilePhoto size={180} aboveFold />
      </div>
      <div className="prose">
        <p>
          Sou programador web e mobile em Cuiabá, Mato Grosso (MT), e curso
          Engenharia de Software. Trabalho com integrações, automação e
          inteligência artificial (IA) aplicada.
        </p>
        <p>
          Cheguei ao desenvolvimento pela robótica e pelo suporte a sistemas
          empresariais. Programar robôs, investigar falhas no ERP e conectar
          APIs me ensinou a olhar para o fluxo completo: o que a pessoa precisa,
          como os dados circulam e o que precisa continuar funcionando depois da
          entrega.
        </p>
        <h2>O que faço como dev full stack</h2>
        <p>
          No front-end, uso React e Next.js. No back-end, desenvolvo APIs com
          Node.js e conecto bancos de dados. Para apps mobile, uso React Native
          e Expo. Nos sistemas empresariais, trabalho com SQL, TOTVS Protheus e
          integrações entre sistemas.
        </p>
        <p>
          Gosto de trabalhar com IA, treinar modelos e testar soluções para
          problemas que encontro nos meus projetos. No{" "}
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
          <p>{educationInstitutions.current} · conclusão prevista para 2030.</p>
        </div>
        <div className="education">
          <span className="eyebrow">2022 — 2024 · Concluído</span>
          <h3>Técnico em Desenvolvimento de Sistemas</h3>
          <p>{educationInstitutions.technical}.</p>
        </div>
        <p>
          <a href={profile.lattes}>Consultar meu currículo Lattes no CNPq</a>
        </p>
        <h2>Reconhecimentos em equipe</h2>
        <ul>
          <li>
            <Link href="/eventos#hackathon-sesi-experience">GapWise</Link> · 1º
            lugar no Hackathon SESI Experience 2026.
          </li>
          <li>
            <Link href="/projetos/airmetrics">AirMetrics</Link> · 2º lugar no
            NASA Space Apps Challenge Cuiabá 2025.
          </li>
          <li>
            <Link href="/projetos/sulco">Sulco (Data Beat)</Link> · 2º lugar no
            NASA Space Apps Challenge Cuiabá 2026.
          </li>
          <li>
            <Link href="/eventos#hackalucas">HackaLucas</Link> · 4º lugar no
            desafio Sicredi do HackStars Batch #4 em 2026.
          </li>
          <li>
            TuiuTech #9604 · Prêmio de Autônomo no Festival SESI de Robótica Off
            Season 2024.
          </li>
        </ul>
        <h2>Robótica e comunidade</h2>
        <p>
          Na FIRST, fui líder de eletrônica e desenvolvedor nas equipes MTech e
          TuiuTech, programando robôs em Java e integrando sensores.
        </p>
        <p>
          Em 2026, fui ao{" "}
          <Link href="/eventos#web-summit-lisboa">Web Summit Lisboa</Link> com a
          equipe FiveWise, na missão técnica do Sebrae Mato Grosso. Em
          hackathons, trabalhei com equipes em projetos de logística, observação
          da Terra e proteção de crianças no ambiente digital.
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
