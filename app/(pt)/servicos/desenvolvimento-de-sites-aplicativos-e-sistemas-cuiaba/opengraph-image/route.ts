import { renderOgImage } from "@/lib/og-image";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    eyebrow: "Atendimento on-line",
    title: "Sites, aplicativos",
    subtitle: "e sistemas sob medida",
    footer: "Lucas Estrela · Desenvolvedor Full Stack",
  });
}
