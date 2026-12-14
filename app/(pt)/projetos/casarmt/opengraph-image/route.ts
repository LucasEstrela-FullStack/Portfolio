import { renderOgImage } from "@/lib/og-image";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    eyebrow: "Case · Desenvolvimento em parceria",
    title: "CasarMT",
    subtitle: "Inscrição e validação por QR Code",
    footer: "Lucas Estrela · Desenvolvedor Full Stack em Cuiabá",
  });
}
