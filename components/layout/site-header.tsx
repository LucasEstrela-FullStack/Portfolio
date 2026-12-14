import Link from "next/link";
import { MapPin } from "lucide-react";
import { ProfilePhoto } from "@/components/profile/profile-photo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { profile } from "@/content/portfolio";
import { localizedPath, type Locale } from "@/lib/localization";
import { LanguageToggle } from "./language-toggle";

export function SiteHeader({ locale }: { locale: Locale }) {
  const isEnglish = locale === "en";

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          href={localizedPath("home", locale)}
          className="identity"
          aria-label={
            isEnglish ? "Lucas Estrela, home" : "Lucas Estrela, início"
          }
        >
          <span className="avatar">
            <ProfilePhoto size={42} decorative />
          </span>
          <span>
            <strong>{profile.shortName}</strong>
            <small>{isEnglish ? "Full-stack developer" : profile.role}</small>
          </span>
        </Link>
        <div className="header-preferences">
          <span className="header-location">
            <MapPin size={15} aria-hidden="true" />
            {isEnglish ? "Cuiabá, MT · Brazil" : profile.location}
          </span>
          <LanguageToggle locale={locale} />
          <ThemeToggle locale={locale} />
        </div>
      </div>
    </header>
  );
}
