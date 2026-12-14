type Theme = "light" | "dark";

export const themeStorageKey = "portfolio-theme";

const darkPreference = "(prefers-color-scheme: dark)";
const themeChangeEvent = "portfolio-theme-change";

export function getTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  if (theme === "light" || theme === "dark") return theme;
  return window.matchMedia(darkPreference).matches ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Theme still works for this page when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function subscribeToTheme(onChange: () => void) {
  const preference = window.matchMedia(darkPreference);

  function syncStorage(event: StorageEvent) {
    if (event.key !== themeStorageKey && event.key !== null) return;

    const theme = event.newValue;
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    } else {
      delete document.documentElement.dataset.theme;
    }
    onChange();
  }

  preference.addEventListener("change", onChange);
  window.addEventListener("storage", syncStorage);
  window.addEventListener(themeChangeEvent, onChange);

  return () => {
    preference.removeEventListener("change", onChange);
    window.removeEventListener("storage", syncStorage);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}
