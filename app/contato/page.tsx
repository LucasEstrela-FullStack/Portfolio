import { ArrowUpRight, GitBranch, BriefcaseBusiness, Mail } from "lucide-react";
import { PageHeading } from "@/components/ui/page-heading";
import { profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Contato",
  "Entre em contato com Lucas Estrela para projetos, oportunidades e conversas sobre desenvolvimento de software.",
  "/contato",
);
export default function ContactPage() {
  return (
    <>
      <PageHeading
        eyebrow="Contato"
        title="Vamos conversar"
        description="Tem um projeto em mente, uma oportunidade ou quer trocar uma ideia sobre tecnologia? Me encontre por aqui."
      />
      <div className="contact-options">
        {[
          {
            label: "E-mail",
            value: profile.email,
            href: `mailto:${profile.email}`,
            icon: Mail,
          },
          {
            label: "LinkedIn",
            value: "Lucas Abreu Estrela",
            href: profile.linkedin,
            icon: BriefcaseBusiness,
          },
          {
            label: "GitHub",
            value: "LucasEstrela-FullStack",
            href: profile.github,
            icon: GitBranch,
          },
        ].map(({ label, value, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={label === "E-mail" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <Icon size={23} />
            <span>
              <small>{label}</small>
              <strong>{value}</strong>
            </span>
            <ArrowUpRight size={22} />
          </a>
        ))}
      </div>
      <p className="location-note">{profile.location}</p>
    </>
  );
}
