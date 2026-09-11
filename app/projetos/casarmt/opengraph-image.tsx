import { ogContentType, ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Case CasarMT: inscrição e validação por QR Code";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Case · Desenvolvimento em parceria",
    title: "CasarMT",
    subtitle: "Inscrição e validação por QR Code",
    footer: "Lucas Estrela · Desenvolvedor Full Stack em Cuiabá",
  });
}
