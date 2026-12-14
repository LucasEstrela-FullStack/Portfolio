import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";
import { PageSchema, StructuredData } from "@/components/seo/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import { servicePath } from "@/lib/routes";
import { profile, serviceCoverage } from "@/content/portfolio";
import { casarmt } from "@/content/casarmt";

const title = "Desenvolvimento de sites, aplicativos e sistemas";
const description = `Sites, apps, sistemas e automações sob medida. ${serviceCoverage}`;

export const metadata = pageMetadata(title, description, servicePath, {
  url: `${servicePath}/opengraph-image`,
  alt: "Sites, aplicativos e sistemas sob medida com atendimento on-line.",
});

export default function ServicesPage() {
  const whatsapp = new URL(profile.whatsapp);
  whatsapp.searchParams.set(
    "text",
    "Oi, Lucas! Quero conversar sobre um projeto.",
  );

  return (
    <>
      <PageSchema name={title} path={servicePath} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description,
          serviceType:
            "Criação e melhoria de sites, aplicativos mobile, sistemas e integrações",
          areaServed: [
            { "@type": "Country", name: "Brasil" },
            "Atendimento on-line no exterior",
          ],
          provider: {
            "@type": "Person",
            name: profile.name,
            ...(siteUrl ? { "@id": siteUrl + "/#person" } : {}),
          },
          ...(siteUrl
            ? {
                url: new URL(servicePath, siteUrl).href,
                availableChannel: {
                  "@type": "ServiceChannel",
                  name: "Atendimento on-line",
                  serviceUrl: new URL("/contato", siteUrl).href,
                },
              }
            : {}),
        }}
      />
      <PageHeading eyebrow="Serviços" title={title} description={description} />
      <div className="service-copy">
        <div className="project-actions">
          <Button asChild>
            <a href={whatsapp.href} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              Conversar pelo WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contato">Ver outras formas de contato</Link>
          </Button>
        </div>
        <section>
          <h2>Começamos pelo problema</h2>
          <p>
            Primeiro, entendo o que está impedindo seu negócio de avançar. Pode
            ser a falta de um site, um processo manual, uma página lenta ou
            sistemas que não conversam entre si. A solução nasce desse objetivo,
            sem adicionar funções que você não precisa.
          </p>
        </section>
        <section>
          <h2>Como posso ajudar</h2>
          <ul>
            <li>
              <strong>Sites institucionais e landing pages:</strong> apresente
              seu negócio e transforme visitas em contatos.
            </li>
            <li>
              <strong>Aplicações web:</strong> painéis administrativos,
              dashboards, cadastros e fluxos para a sua operação.
            </li>
            <li>
              <strong>Aplicativos mobile:</strong> experiências para Android e
              iOS conectadas às necessidades do seu negócio.
            </li>
            <li>
              <strong>Integrações e automações:</strong> conecte APIs, bancos de
              dados e tarefas repetitivas.
            </li>
            <li>
              <strong>Soluções com IA:</strong> aplique inteligência artificial
              em análises, conteúdo e fluxos do seu negócio.
            </li>
            <li>
              <strong>Manutenção e melhorias em sites:</strong> ajuste
              desempenho, experiência, acessibilidade e SEO técnico do seu site
              atual.
            </li>
          </ul>
          <p>
            Defino com você quais dispositivos e plataformas o projeto precisa
            atender.
          </p>
        </section>
        <section aria-labelledby="duvidas-sobre-projetos">
          <h2 id="duvidas-sobre-projetos">
            Dúvidas sobre sites, apps e sistemas
          </h2>
          <dl className="service-questions">
            <div>
              <dt>Posso contratar de outra cidade ou país?</dt>
              <dd>
                Sim. Podemos combinar o escopo e acompanhar o projeto à
                distância, de qualquer cidade do Brasil ou do exterior.
              </dd>
            </div>
            <div>
              <dt>Você faz site para empresas?</dt>
              <dd>
                Sim. Posso criar um site para apresentar sua empresa, uma página
                para divulgar um serviço ou melhorar um site que já existe. O
                objetivo da página ajuda a definir o que ela precisa ter.
              </dd>
            </div>
            <div>
              <dt>Quero tirar um app do papel. Por onde começo?</dt>
              <dd>
                Conte quem vai usar o aplicativo e qual tarefa ele precisa
                resolver. Com isso, dá pra definir um produto mínimo viável
                (MVP), a primeira versão para testar a ideia, e avaliar se faz
                sentido começar pelo navegador, pelo Android ou pelo iPhone.
              </dd>
            </div>
            <div>
              <dt>Dá pra trocar minhas planilhas por um sistema?</dt>
              <dd>
                Podemos começar pela planilha que mais dá retrabalho, como a de
                cadastros, agendamentos ou inscrições. No{" "}
                <Link href={casarmt.path}>CasarMT</Link>, a equipe organizou as
                inscrições em um sistema e validou a entrada por QR Code.
              </dd>
            </div>
            <div>
              <dt>Dá pra integrar meu site com o sistema que já uso?</dt>
              <dd>
                Depende dos recursos disponíveis no sistema. Uma integração por
                API, por exemplo, pode evitar que sua equipe cadastre a mesma
                informação em dois lugares. Primeiro, verifico quais dados
                precisam circular e quais integrações o sistema oferece.
              </dd>
            </div>
            <div>
              <dt>Você cria dashboards e relatórios para empresas?</dt>
              <dd>
                Sim. Primeiro, defino com você quais indicadores o painel
                precisa mostrar. Depois, avalio se os dados podem vir de um
                banco de dados, de uma API ou das planilhas que a equipe já usa.
              </dd>
            </div>
            <div>
              <dt>Tem como automatizar uma tarefa manual com IA?</dt>
              <dd>
                Posso avaliar o fluxo e identificar onde a automação ajuda.
                Inteligência artificial (IA) pode apoiar tarefas como consultar
                documentos ou resumir texto. Para passos previsíveis, regras
                fixas podem resolver.
              </dd>
            </div>
            <div>
              <dt>Quanto custa desenvolver um site ou aplicativo?</dt>
              <dd>
                A estimativa depende do que a primeira versão precisa fazer.
                Para pedir um orçamento, me conte o objetivo do projeto, o que
                você já tem e se existe uma data importante.
              </dd>
            </div>
          </dl>
        </section>
        <section>
          <h2>Como pedir um orçamento para seu projeto</h2>
          <p>
            Se você quer contratar um dev para criar, melhorar ou automatizar
            algo, me conte qual problema precisa resolver. Se já tem um site ou
            sistema, mande o link. Informe sua cidade ou país e se existe uma
            data importante para o projeto.
          </p>
        </section>
        <section>
          <h2>Desenvolvimento e análise de sistemas</h2>
          <p>
            Além de programar a interface e o back-end, analiso processos, dados
            e integrações para definir uma solução coerente com a operação. Em
            projetos web, trabalho com otimização para mecanismos de busca
            (SEO), incluindo títulos, conteúdo e estrutura das páginas. Também
            verifico velocidade, acessibilidade e navegação.
          </p>
        </section>
        <section>
          <h2>Exemplos de sistemas, integrações e IA</h2>
          <ul>
            <li>
              No CasarMT, o{" "}
              <Link href={casarmt.path}>sistema de inscrição com QR Code</Link>{" "}
              agilizou a entrada no evento. Segundo o relato da parceria, o
              registro passou de minutos para segundos.
            </li>
            <li>
              O <Link href="/projetos/neurohook">NeuroHook</Link> inspeciona
              requisições de webhook e ajuda a preparar o código que processa
              esses dados.
            </li>
            <li>
              O{" "}
              <Link href="/projetos/rag-orchestration">RAG Orchestration</Link>{" "}
              responde perguntas sobre PDFs e indica as páginas que serviram de
              fonte.
            </li>
          </ul>
          <p>
            Veja também outros trabalhos na{" "}
            <Link href="/projetos">página de projetos</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
