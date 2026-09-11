import { ogContentType, ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Desenvolvimento de sites, aplicativos e sistemas em Cuiabá";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Cuiabá, MT · Brasil",
    title: "Sites, aplicativos",
    subtitle: "e sistemas em Cuiabá",
    footer: "Lucas Estrela · Desenvolvedor Full Stack",
  });
}
