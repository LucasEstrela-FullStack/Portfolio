import { ogContentType, ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Lucas Estrela — Desenvolvedor Full Stack em Cuiabá";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Cuiabá, MT · Brasil",
    title: "Lucas Estrela",
    subtitle: "Desenvolvedor Full Stack",
    footer: "Web · Mobile · Integrações · IA nos processos",
  });
}
