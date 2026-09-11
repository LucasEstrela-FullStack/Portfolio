import { PageSchema } from "@/components/seo/structured-data";
import {
  ArrowUpRight,
  GitBranch,
  BriefcaseBusiness,
  Mail,
  MessageCircle,
} from "lucide-react";
import { PageHeading } from "@/components/ui/page-heading";
import { profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { servicePath } from "@/lib/routes";
export const metadata = pageMetadata(
  "Contato",
  "Fale com Lucas Estrela, desenvolvedor Full Stack em Cuiabá, pelo WhatsApp, e-mail ou LinkedIn sobre sites, sistemas, integrações e vagas.",
  "/contato",
);
export default function ContactPage() {
  return (
    <>
      <PageSchema
        name="Contato com Lucas Estrela"
        path="/contato"
        type="ContactPage"
      />
      <PageHeading
        eyebrow="Contato"
        title="Vamos conversar"
        description="Tem um site, sistema ou integração para tirar do papel, uma vaga ou quer trocar uma ideia sobre tecnologia? Escolha o canal que preferir."
      />
      <div className="contact-options">
        {[
          {
            label: "WhatsApp",
            value: profile.phone,
            href: profile.whatsapp,
            icon: MessageCircle,
          },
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
      <p className="section-intro">
        Antes de entrar em contato, você pode conhecer minhas{" "}
        <Link href={servicePath}>
          soluções de sites, aplicativos e sistemas
        </Link>
        .
      </p>
    </>
  );
}
import Link from "next/link";
