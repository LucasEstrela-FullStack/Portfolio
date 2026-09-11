import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";
import { PageSchema, StructuredData } from "@/components/seo/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import { servicePath } from "@/lib/routes";
import { profile } from "@/content/portfolio";
import { casarmt } from "@/content/casarmt";

export const metadata = pageMetadata(
  "Desenvolvimento de sites, aplicativos e sistemas em Cuiabá",
  "Desenvolvimento de sites, aplicativos mobile, sistemas, integrações e soluções com IA para pessoas e empresas em Cuiabá e Várzea Grande.",
  servicePath,
  {
    url: `${servicePath}/opengraph-image`,
    alt: "Desenvolvimento de sites, aplicativos e sistemas em Cuiabá",
  },
);

export default function ServicesPage() {
  return (
    <>
      <PageSchema
        name="Desenvolvimento de sites, aplicativos e sistemas em Cuiabá"
        path={servicePath}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Desenvolvimento de soluções digitais em Cuiabá",
          serviceType:
            "Criação e melhoria de sites, aplicativos mobile, sistemas e integrações",
          areaServed: [
            { "@type": "City", name: "Cuiabá" },
            { "@type": "City", name: "Várzea Grande" },
          ],
          provider: {
            "@type": "Person",
            name: profile.name,
            ...(siteUrl ? { "@id": siteUrl + "/#person" } : {}),
          },
          ...(siteUrl ? { url: new URL(servicePath, siteUrl).href } : {}),
        }}
      />
      <PageHeading
        eyebrow="Programador · Desenvolvedor · Analista de Sistemas"
        title="Desenvolvimento de sites, aplicativos e sistemas em Cuiabá"
        description="Sou Lucas Estrela, desenvolvedor Full Stack e analista de sistemas. Crio soluções web e mobile, integrações, automações e aplicações com IA para pessoas, profissionais e empresas."
      />
      <div className="service-copy">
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
              <strong>Sites e landing pages:</strong> apresente seu negócio e
              transforme visitas em contatos.
            </li>
            <li>
              <strong>Aplicações web:</strong> painéis, cadastros e fluxos
              feitos para a sua operação.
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
              <strong>Melhorias:</strong> ajuste desempenho, experiência,
              acessibilidade e SEO técnico do seu site atual.
            </li>
          </ul>
          <p>
            Cada entrega funciona no celular e no computador, com código
            organizado e uma experiência simples para quem usa.
          </p>
        </section>
        <section>
          <h2>Ficou interessado? Vamos conversar.</h2>
          <p>
            Conte o que você quer criar, melhorar ou automatizar. Vou entender
            sua necessidade e conversar com você sobre uma solução possível.
          </p>
          <div className="project-actions">
            <Button asChild>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={16} aria-hidden="true" />
                Chamar no WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contato">Ver outros contatos</Link>
            </Button>
          </div>
        </section>
        <section>
          <h2>Desenvolvimento e análise de sistemas</h2>
          <p>
            Além de programar a interface e o back-end, analiso processos, dados
            e integrações para definir uma solução coerente com a operação. Em
            projetos web, estruturo títulos, conteúdo e páginas para mecanismos
            de busca e verifico velocidade, acessibilidade e navegação.
          </p>
        </section>
        <section>
          <h2>Resultado em um projeto real</h2>
          <p>
            O <Link href={casarmt.path}>case CasarMT</Link> mostra um sistema em
            uso: inscrição e validação por QR Code no plantão de vendas,
            desenvolvido em parceria com Nerison Silva. Segundo o relato da
            parceria, registros que levavam minutos passaram a levar segundos.
          </p>
          <p>
            Veja também outros trabalhos na{" "}
            <Link href="/projetos">página de projetos</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
