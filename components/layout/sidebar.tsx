"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  House,
  PanelsTopLeft,
  FileText,
  Wrench,
  UserRound,
  Mail,
  GitBranch,
  BriefcaseBusiness,
  ArrowUpRight,
  Camera,
  Ellipsis,
} from "lucide-react";
import { profile } from "@/content/profile";
import { isNavigationItemActive } from "@/lib/navigation";
import { switchLocalePath, type Locale } from "@/lib/localization";

// No celular, os itens com inMoreMenu aparecem no menu "Mais".
const navigation = [
  { href: "/", label: "Início", icon: "home", inMoreMenu: false },
  { href: "/projetos", label: "Projetos", icon: "projects", inMoreMenu: false },
  {
    href: "/experiencia",
    label: "Experiência",
    icon: "experience",
    inMoreMenu: true,
  },
  {
    href: "/tecnologias",
    label: "Tecnologias",
    icon: "tools",
    inMoreMenu: true,
  },
  { href: "/sobre", label: "Sobre", icon: "about", inMoreMenu: false },
  { href: "/eventos", label: "Eventos", icon: "events", inMoreMenu: true },
  { href: "/contato", label: "Contato", icon: "contact", inMoreMenu: false },
] as const;

const icons = {
  home: House,
  projects: PanelsTopLeft,
  experience: FileText,
  tools: Wrench,
  about: UserRound,
  contact: Mail,
  events: Camera,
};

const englishLabels = {
  home: "Home",
  projects: "Projects",
  experience: "Experience",
  tools: "Technologies",
  about: "About",
  contact: "Contact",
  events: "Events",
};

export function Sidebar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const isEnglish = locale === "en";
  const items = navigation.map((item) => ({
    ...item,
    href: isEnglish ? switchLocalePath(item.href, "pt-BR", "en") : item.href,
    label: isEnglish ? englishLabels[item.icon] : item.label,
  }));
  // Guarda a rota em que o menu foi aberto: ao navegar, ele fecha sozinho.
  const [moreOpenAt, setMoreOpenAt] = useState<string | null>(null);
  const moreOpen = moreOpenAt === pathname;
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreItems = items.filter((item) => item.inMoreMenu);
  const moreActive = moreItems.some((item) =>
    isNavigationItemActive(pathname, item.href),
  );

  useEffect(() => {
    if (!moreOpen) return;
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setMoreOpenAt(null);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMoreOpenAt(null);
      moreButtonRef.current?.focus();
    }
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [moreOpen]);

  return (
    <aside className="sidebar">
      <nav
        ref={navRef}
        className="navigation"
        aria-label={isEnglish ? "Main navigation" : "Navegação principal"}
      >
        {items.map(({ href, label, icon, inMoreMenu }) => {
          const Icon = icons[icon];
          const isActive = isNavigationItemActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={inMoreMenu ? "nav-link in-more-menu" : "nav-link"}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
        <button
          ref={moreButtonRef}
          type="button"
          className="nav-link nav-more"
          aria-expanded={moreOpen}
          aria-controls={moreOpen ? "more-navigation" : undefined}
          data-active={moreActive || undefined}
          onClick={() => setMoreOpenAt(moreOpen ? null : pathname)}
        >
          <Ellipsis size={17} aria-hidden="true" />
          <span>{isEnglish ? "More" : "Mais"}</span>
        </button>
        {moreOpen && (
          <div id="more-navigation" className="nav-more-panel">
            {moreItems.map(({ href, label, icon }) => {
              const Icon = icons[icon];
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={
                    isNavigationItemActive(pathname, href) ? "page" : undefined
                  }
                  className="nav-more-link"
                  onClick={() => setMoreOpenAt(null)}
                >
                  <Icon size={17} aria-hidden="true" />
                  {label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
      <div className="social-links">
        <p className="eyebrow">{isEnglish ? "On the web" : "Na web"}</p>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <GitBranch size={16} />
          GitHub
          <ArrowUpRight size={13} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <BriefcaseBusiness size={16} />
          LinkedIn
          <ArrowUpRight size={13} />
        </a>
        <a href={`mailto:${profile.email}`}>
          <Mail size={16} />
          {isEnglish ? "Email" : "E-mail"}
          <ArrowUpRight size={13} />
        </a>
      </div>
      <div className="sidebar-note">
        <small>© {new Date().getFullYear()} Lucas Estrela</small>
      </div>
    </aside>
  );
}
