"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchLocalePath, type Locale } from "@/lib/localization";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const isEnglish = locale === "en";
  const target = isEnglish ? "pt-BR" : "en";

  return (
    <Link
      href={switchLocalePath(pathname, locale, target)}
      prefetch={false}
      className="language-toggle"
      hrefLang={target}
      lang={target}
      aria-label={isEnglish ? "Mudar para português" : "Switch to English"}
    >
      <svg
        aria-hidden="true"
        className="language-flag"
        width="20"
        height="14"
        viewBox="0 0 20 14"
      >
        {isEnglish ? (
          <>
            <path fill="#009739" d="M0 0h20v14H0z" />
            <path fill="#ffdf00" d="m10 1.6 7.4 5.4-7.4 5.4L2.6 7z" />
            <circle fill="#002776" cx="10" cy="7" r="3" />
            <path
              fill="none"
              stroke="#fff"
              strokeWidth=".65"
              d="M7.4 5.8q3.1-.1 5.5 2.1"
            />
          </>
        ) : (
          <>
            <path fill="#fff" d="M0 0h20v14H0z" />
            <path
              fill="#b31942"
              d="M0 0h20v1H0zm0 2.17h20v1H0zm0 2.17h20v1H0zm0 2.16h20v1H0zm0 2.17h20v1H0zm0 2.16h20v1H0zM0 13h20v1H0z"
            />
            <path fill="#3c3b6e" d="M0 0h8.6v7.5H0z" />
            <path
              fill="none"
              stroke="#fff"
              strokeLinecap="round"
              strokeWidth=".65"
              d="M1.5 1.5h.1m2.7 0h.1m2.7 0h.1M2.9 2.7H3m2.6 0h.1M1.5 3.8h.1m2.7 0h.1m2.7 0h.1M2.9 4.9H3m2.6 0h.1M1.5 6h.1m2.7 0h.1m2.7 0h.1"
            />
          </>
        )}
      </svg>
      {isEnglish ? "PT" : "EN"}
    </Link>
  );
}
