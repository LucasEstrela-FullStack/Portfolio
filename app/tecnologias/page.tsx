import { PageHeading } from "@/components/ui/page-heading";
import { toolGroups } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Tecnologias",
  "Ferramentas e tecnologias usadas por Lucas Estrela em interfaces, APIs, dados e integrações.",
  "/tecnologias",
);
export default function ToolsPage() {
  return (
    <>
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
            <ul>
              {group.tools.map((tool) => (
                <li key={tool}>
                  <span className="tool-mark" aria-hidden="true">
                    {tool.slice(0, 2)}
                  </span>
                  {tool}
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
    </>
  );
}
