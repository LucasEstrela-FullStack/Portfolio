import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnglishPage, englishPageMetadata } from "@/components/english/pages";
import { EnglishCasePage } from "@/components/english/case-study";
import { getEnglishCase } from "@/content/project-cases-en";
import { projectCaseStudies } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
import {
  getIndexableRoutes,
  localizedPath,
  localizedProjectPath,
  pageRoutes,
} from "@/lib/routes";

type Props = { params: Promise<{ segments?: string[] }> };

export function generateStaticParams() {
  return getIndexableRoutes(projectCaseStudies, "en").map((path) => ({
    segments: path.split("/").slice(2),
  }));
}

async function getPage(params: Props["params"]) {
  const { segments = [] } = await params;
  const path = ["/en", ...segments].join("/");
  const route = pageRoutes.find((key) => localizedPath(key, "en") === path);
  if (route) return { route, path } as const;

  const [category, slug] = segments;
  if (category === "projects" && slug && segments.length === 2) {
    const project = getEnglishCase(slug);
    if (project)
      return { slug, project, path: localizedProjectPath(slug, "en") } as const;
  }

  notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage(params);
  if (page.route) {
    const { title, description } = englishPageMetadata[page.route];
    return pageMetadata(title, description, page.path, undefined, "en");
  }
  return pageMetadata(
    page.project.seoTitle,
    page.project.description,
    page.path,
    undefined,
    "en",
  );
}

export default async function Page({ params }: Props) {
  const page = await getPage(params);
  return page.route ? (
    <EnglishPage route={page.route} />
  ) : (
    <EnglishCasePage slug={page.slug} />
  );
}
