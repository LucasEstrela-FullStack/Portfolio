import Link from "next/link";
import { profile } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";
import { localizedPath, type Locale } from "@/lib/localization";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function PageSchema({
  name,
  path,
  type = "WebPage",
  parents = [],
  locale = "pt-BR",
}: {
  name: string;
  path: string;
  type?:
    "WebPage" | "AboutPage" | "ProfilePage" | "ContactPage" | "CollectionPage";
  parents?: { name: string; path: string }[];
  locale?: Locale;
}) {
  const home = localizedPath("home", locale);
  const hasBreadcrumb = path !== home;
  const breadcrumbItems = [
    { name: locale === "en" ? "Home" : "Início", path: home },
    ...parents,
    { name, path },
  ];
  const navigation = hasBreadcrumb ? (
    <nav
      aria-label={locale === "en" ? "Breadcrumb" : "Caminho da página"}
      className="breadcrumbs"
    >
      {breadcrumbItems.map((item, index) => (
        <span key={item.path}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {index === breadcrumbItems.length - 1 ? (
            <span aria-current="page">{item.name}</span>
          ) : (
            <Link href={item.path}>{item.name}</Link>
          )}
        </span>
      ))}
    </nav>
  ) : null;
  if (!siteUrl) return navigation;
  const url = new URL(path, siteUrl).href;
  const page = {
    "@type": type,
    "@id": url + "#webpage",
    url,
    name,
    inLanguage: locale,
    isPartOf: { "@id": siteUrl + "/#website" },
    about: { "@id": siteUrl + "/#person" },
    author: {
      "@type": "Person",
      name: profile.name,
      "@id": siteUrl + "/#person",
    },
    ...(type === "ProfilePage"
      ? { mainEntity: { "@id": siteUrl + "/#person" } }
      : {}),
    ...(hasBreadcrumb ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumb",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).href,
    })),
  };
  return (
    <>
      {navigation}
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [page, ...(hasBreadcrumb ? [breadcrumb] : [])],
        }}
      />
    </>
  );
}

export function PortfolioWorkSchema({
  name,
  description,
  path,
  source,
  technologies,
  contributors = [],
  locale = "pt-BR",
}: {
  name: string;
  description: string;
  path: string;
  source?: string;
  technologies?: string[];
  contributors?: string[];
  locale?: Locale;
}) {
  if (!siteUrl) return null;
  const url = new URL(path, siteUrl).href;
  const isSourceCode = Boolean(source?.includes("github.com"));

  return (
    <StructuredData
      data={{
        "@context": "https://schema.org",
        "@type": isSourceCode ? "SoftwareSourceCode" : "CreativeWork",
        "@id": url + "#project",
        name,
        description,
        url,
        inLanguage: locale,
        author: { "@id": siteUrl + "/#person" },
        ...(source
          ? isSourceCode
            ? { codeRepository: source.split("#")[0] }
            : { citation: source }
          : {}),
        ...(technologies?.length ? { keywords: technologies.join(", ") } : {}),
        ...(contributors.length
          ? {
              contributor: contributors.map((person) => ({
                "@type": "Person",
                name: person,
              })),
            }
          : {}),
      }}
    />
  );
}

export function ItemListSchema({
  name,
  items,
}: {
  name: string;
  items: { name: string; path: string }[];
}) {
  if (!siteUrl) return null;
  return (
    <StructuredData
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: new URL(item.path, siteUrl).href,
        })),
      }}
    />
  );
}
