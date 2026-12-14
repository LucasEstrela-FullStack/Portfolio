import { themeStorageKey } from "./theme-store";

const source = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {}`;

export function ThemeBoot() {
  return (
    <script id="portfolio-theme" dangerouslySetInnerHTML={{ __html: source }} />
  );
}
