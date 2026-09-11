"use client";
import Link from "next/link";
import { ProfilePhoto } from "@/components/profile/profile-photo";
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
import { motion, useReducedMotion } from "motion/react";
import { navigation, profile } from "@/content/portfolio";
import { isNavigationItemActive } from "@/lib/navigation";

const icons = {
  home: House,
  projects: PanelsTopLeft,
  experience: FileText,
  tools: Wrench,
  about: UserRound,
  contact: Mail,
  events: Camera,
};

export function Sidebar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  // Guarda a rota em que o menu foi aberto: ao navegar, ele fecha sozinho.
  const [moreOpenAt, setMoreOpenAt] = useState<string | null>(null);
  const moreOpen = moreOpenAt === pathname;
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreItems = navigation.filter((item) => item.inMoreMenu);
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
      <Link href="/" className="identity" aria-label="Lucas Estrela, início">
        <span className="avatar">
          <ProfilePhoto size={42} decorative />
        </span>
        <span>
          <strong>{profile.shortName}</strong>
          <small>{profile.role}</small>
        </span>
      </Link>
      <nav ref={navRef} className="navigation" aria-label="Navegação principal">
        {navigation.map(({ href, label, icon, inMoreMenu }) => {
          const Icon = icons[icon];
          const isActive = isNavigationItemActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={inMoreMenu ? "nav-link in-more-menu" : "nav-link"}
            >
              {isActive && (
                <motion.span
                  className="nav-active"
                  layoutId="navigation-active"
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                />
              )}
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
          <span>Mais</span>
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
        <p className="eyebrow">Na web</p>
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
          E-mail
          <ArrowUpRight size={13} />
        </a>
      </div>
      <div className="sidebar-note">
        <span className="status-dot" />
        {profile.location}
        <small>© {new Date().getFullYear()} Lucas Estrela</small>
      </div>
    </aside>
  );
}
