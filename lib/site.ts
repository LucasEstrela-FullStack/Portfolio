type SiteEnvironment = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  VERCEL_ENV?: string;
  NODE_ENV?: string;
};

export function resolveSiteUrl(env: SiteEnvironment): string | undefined {
  const value =
    env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + env.VERCEL_PROJECT_PRODUCTION_URL
      : undefined);
  if (!value) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.hostname === "localhost" ||
    url.hostname === "127.0.0.1"
  ) {
    throw new Error(
      "Configure o domínio público HTTPS, sem caminho, em NEXT_PUBLIC_SITE_URL.",
    );
  }
  return url.origin;
}

export function canIndex(env: SiteEnvironment): boolean {
  return (
    Boolean(resolveSiteUrl(env)) &&
    env.NODE_ENV === "production" &&
    (!env.VERCEL_ENV || env.VERCEL_ENV === "production")
  );
}

const deploymentEnvironment: SiteEnvironment = {
  ...process.env,
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://lucas-estrela.vercel.app",
};

export const siteUrl = resolveSiteUrl(deploymentEnvironment);
export const indexable = canIndex(deploymentEnvironment);
