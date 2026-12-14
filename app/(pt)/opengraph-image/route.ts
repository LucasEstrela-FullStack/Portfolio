import { renderOgImage } from "@/lib/og-image";
import { profile } from "@/content/portfolio";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    eyebrow: profile.location,
    title: "Lucas Estrela",
    subtitle: "Desenvolvedor Full Stack",
    footer: "Web · Mobile · Integrações · IA nos processos",
  });
}
