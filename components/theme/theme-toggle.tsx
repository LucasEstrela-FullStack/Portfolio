"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeToTheme } from "./theme-store";

export function ThemeToggle({ locale = "pt-BR" }: { locale?: string }) {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => null);
  const label = locale === "en" ? "Dark theme" : "Tema escuro";

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title={label}
      onClick={() => setTheme(getTheme() === "dark" ? "light" : "dark")}
    >
      <Moon size={17} className="theme-icon-moon" aria-hidden="true" />
      <Sun size={17} className="theme-icon-sun" aria-hidden="true" />
    </button>
  );
}
