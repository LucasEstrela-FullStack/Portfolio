import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localizedPath, type Locale } from "@/lib/localization";

export function Footer({ locale }: { locale: Locale }) {
  const isEnglish = locale === "en";
  return (
    <footer className="site-footer">
      <span className="footer-word" aria-hidden="true">
        ESTRELA
      </span>
      <Link href={localizedPath("contact", locale)}>
        {isEnglish ? "Let’s talk" : "Vamos conversar"}{" "}
        <ArrowUpRight size={20} aria-hidden="true" />
      </Link>
      <Link href={localizedPath("services", locale)}>
        {isEnglish ? "Development services" : "Serviços de desenvolvimento"}
      </Link>
      <p>{isEnglish ? "From Cuiabá to the web." : "De Cuiabá para a web."}</p>
    </footer>
  );
}
