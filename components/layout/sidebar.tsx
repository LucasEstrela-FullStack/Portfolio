"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Code2,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { navigation, profile } from "@/content/portfolio";

const icons = {
  home: House,
  projects: PanelsTopLeft,
  experience: FileText,
  tools: Wrench,
  about: UserRound,
  contact: Mail,
};

export function Sidebar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  return (
    <aside className="sidebar">
      <Link href="/" className="identity" aria-label="Lucas Estrela, início">
        <span className="avatar">
          <Code2 size={23} />
        </span>
        <span>
          <strong>{profile.shortName}</strong>
          <small>Full Stack Developer</small>
        </span>
      </Link>
      <nav className="navigation" aria-label="Navegação principal">
        {navigation.map(({ href, label, icon }) => {
          const Icon = icons[icon];
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className="nav-link"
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
