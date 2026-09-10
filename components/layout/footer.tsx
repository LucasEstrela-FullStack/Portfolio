import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-word" aria-hidden="true">
        ESTRELA
      </span>
      <Link href="/contato">
        Vamos conversar <ArrowUpRight size={20} />
      </Link>
      <p>De Cuiabá para a web.</p>
    </footer>
  );
}
