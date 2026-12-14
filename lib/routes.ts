export const servicePath =
  "/servicos/desenvolvimento-de-sites-aplicativos-e-sistemas-cuiaba";

export const locales = ["pt-BR", "en"] as const;
export type Locale = (typeof locales)[number];

const pagePaths = {
  home: { "pt-BR": "/", en: "/en" },
  about: { "pt-BR": "/sobre", en: "/en/about" },
  events: { "pt-BR": "/eventos", en: "/en/events" },
  contact: { "pt-BR": "/contato", en: "/en/contact" },
  projects: { "pt-BR": "/projetos", en: "/en/projects" },
  experience: { "pt-BR": "/experiencia", en: "/en/experience" },
  technologies: { "pt-BR": "/tecnologias", en: "/en/technologies" },
  services: { "pt-BR": servicePath, en: "/en/services" },
} as const;

export type PageRoute = keyof typeof pagePaths;
export const pageRoutes = Object.keys(pagePaths) as PageRoute[];

export function localizedPath(route: PageRoute, locale: Locale): string {
  return pagePaths[route][locale];
}

export function localizedProjectPath(slug: string, locale: Locale) {
  return `${localizedPath("projects", locale)}/${slug}`;
}

export function projectPath(slug: string) {
  return localizedProjectPath(slug, "pt-BR");
}

export function switchLocalePath(pathname: string, from: Locale, to: Locale) {
  const page = pageRoutes.find((key) => localizedPath(key, from) === pathname);
  if (page) return localizedPath(page, to);

  const projectPrefix = localizedPath("projects", from) + "/";
  if (pathname.startsWith(projectPrefix)) {
    const slug = pathname.slice(projectPrefix.length);
    if (slug && !slug.includes("/")) return localizedProjectPath(slug, to);
  }

  return localizedPath("home", to);
}

export function getIndexableRoutes(
  projects: readonly { slug: string }[],
  locale: Locale = "pt-BR",
) {
  return [
    ...pageRoutes.map((route) => localizedPath(route, locale)),
    localizedProjectPath("casarmt", locale),
    ...projects.map(({ slug }) => localizedProjectPath(slug, locale)),
  ];
}

export const indexableRoutes = [
  "/",
  "/sobre",
  "/eventos",
  "/contato",
  "/projetos",
  "/experiencia",
  "/tecnologias",
  servicePath,
  "/projetos/casarmt",
  "/projetos/neurohook",
  "/projetos/streakfit",
  "/projetos/aparatus",
  "/projetos/devroast",
] as const;
