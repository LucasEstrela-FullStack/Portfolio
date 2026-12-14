import { renderOgImage } from "@/lib/og-image";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    eyebrow: "Cuiabá, MT · Brazil",
    title: "Lucas Estrela",
    subtitle: "Full-stack developer",
    footer: "Web · Mobile · Integrations · Applied AI",
  });
}
