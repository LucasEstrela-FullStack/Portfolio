import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description:
    "O endereço solicitado não foi encontrado no portfólio de Lucas Estrela.",
  alternates: {},
  openGraph: {
    title: "Página não encontrada | Lucas Estrela",
    description:
      "O endereço solicitado não foi encontrado no portfólio de Lucas Estrela.",
  },
  twitter: {
    card: "summary",
    title: "Página não encontrada | Lucas Estrela",
    description:
      "O endereço solicitado não foi encontrado no portfólio de Lucas Estrela.",
  },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHeading
        eyebrow="Erro 404"
        title="Página não encontrada"
        description="O endereço pode ter mudado ou não existe mais. Veja os projetos ou volte ao início."
      />
      <div className="project-actions">
        <Button asChild>
          <Link href="/projetos">Ver projetos</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </>
  );
}
