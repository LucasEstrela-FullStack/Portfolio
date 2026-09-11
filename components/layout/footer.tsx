import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicePath } from "@/lib/routes";
export function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-word" aria-hidden="true">
        ESTRELA
      </span>
      <Link href="/contato">
        Vamos conversar <ArrowUpRight size={20} />
      </Link>
      <Link href={servicePath}>Soluções digitais em Cuiabá</Link>
      <p>De Cuiabá para a web.</p>
    </footer>
  );
}
