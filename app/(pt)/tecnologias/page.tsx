import Link from "next/link";
import { TechnologyIcon } from "@/components/profile/technology-icon";
import { PageSchema } from "@/components/seo/structured-data";
import { PageHeading } from "@/components/ui/page-heading";
import { toolGroups } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { servicePath } from "@/lib/routes";
export const metadata = pageMetadata(
  "Tecnologias para desenvolvimento web e mobile",
  "Tecnologias que Lucas Estrela usa em interfaces web e mobile, APIs, integrações, dados e IA: React, Next.js, Node.js, PostgreSQL, Python e Gemini.",
  "/tecnologias",
);
export default function ToolsPage() {
  return (
    <>
      <PageSchema
        name="Tecnologias utilizadas por Lucas Estrela"
        path="/tecnologias"
        type="WebPage"
      />
      <PageHeading
        eyebrow="Ferramentas"
        title="Minha stack"
        description="As tecnologias que uso para tirar projetos do papel e manter sistemas funcionando."
      />
      <div className="tool-groups">
        {toolGroups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <p>{group.description}</p>
            <ul className="tool-list" role="list">
              {group.tools.map((tool) => (
                <li key={tool}>
                  <span className="tool-mark" aria-hidden="true">
                    <TechnologyIcon name={tool} />
                  </span>
                  <span className="tool-name">{tool}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <aside className="learning-note">
        <span className="status-dot" />
        <p>
          Em estudo: DevOps, AWS e Google Cloud. Aprendizado contínuo, com
          aplicação em projetos.
        </p>
      </aside>
      <p className="section-intro">
        Veja como aplico essa stack nos meus{" "}
        <Link href="/projetos">projetos</Link> ou conheça as{" "}
        <Link href={servicePath}>soluções digitais que desenvolvo</Link>.
      </p>
    </>
  );
}
