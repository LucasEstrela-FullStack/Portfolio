import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { indexableRoutes } from "../lib/routes.ts";

// Run after a production build: node tests/seo-build.mjs https://your-domain
const origin = new URL(process.argv[2]).origin;
const routes = indexableRoutes;
const titles = new Set();
const descriptions = new Set();
for (const route of routes) {
  const html = readFileSync(
    `.next/server/app/${route === "/" ? "index" : route.slice(1)}.html`,
    "utf8",
  );
  const expected = new URL(route, origin).href;
  assert.match(html, /<html[^>]*lang="pt-BR"/, `${route}: language`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${route}: H1`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, expected, `${route}: canonical`);
  assert.match(
    html,
    /<meta name="robots" content="index, follow"/,
    `${route}: indexable`,
  );
  assert.match(html, /<meta property="og:image"/, `${route}: social image`);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  assert.doesNotMatch(
    html,
    /hreflang="en"/,
    "Do not advertise untranslated English pages",
  );
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  assert.ok(title && description);
  titles.add(title);
  descriptions.add(description);
  const nodes = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),
  ].flatMap((match) => {
    const json = JSON.parse(match[1]);
    return json["@graph"] || [json];
  });
  assert.ok(
    nodes.some((node) => node["@type"] === "Person"),
    `${route}: author`,
  );
  assert.ok(
    nodes.some((node) => node.url === expected && node.inLanguage === "pt-BR"),
    `${route}: localized page schema`,
  );
  if (route !== "/") {
    const breadcrumb = nodes.find((node) => node["@type"] === "BreadcrumbList");
    assert.equal(
      breadcrumb?.itemListElement.at(-1).item,
      expected,
      `${route}: breadcrumb`,
    );
    assert.match(html, /aria-label="Caminho da página"/);
  }
  if (route.startsWith("/servicos/"))
    assert.ok(nodes.some((node) => node["@type"] === "Service"));
  if (route === "/sobre") {
    const profilePage = nodes.find((node) => node["@type"] === "ProfilePage");
    assert.equal(profilePage?.mainEntity?.["@id"], `${origin}/#person`);
  }
  if (["/projetos", "/eventos"].includes(route))
    assert.ok(nodes.some((node) => node["@type"] === "ItemList"));
  if (route === "/projetos/casarmt")
    assert.ok(nodes.some((node) => node["@type"] === "CreativeWork"));
  if (route.startsWith("/projetos/") && route !== "/projetos/casarmt")
    assert.ok(nodes.some((node) => node["@type"] === "SoftwareSourceCode"));
}
assert.equal(titles.size, routes.length, "Unique page titles");
assert.equal(descriptions.size, routes.length, "Unique descriptions");
const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => new URL(match[1]).href)
  .sort();
assert.deepEqual(
  urls,
  routes.map((route) => new URL(route, origin).href).sort(),
);

const notFound = readFileSync(".next/server/app/_not-found.html", "utf8");
assert.match(notFound, /<h1[^>]*>Página não encontrada/, "404: Portuguese");
assert.doesNotMatch(
  notFound,
  /<meta name="robots" content="index/,
  "404: must not be indexable",
);
const home = readFileSync(".next/server/app/index.html", "utf8");
for (const icon of [
  /<link rel="icon" href="\/favicon\.ico/,
  /<link rel="icon" href="\/icon\.svg/,
  /<link rel="apple-touch-icon" href="\/apple-icon\.png/,
])
  assert.match(home, icon, `icon link ${icon}`);

console.log(`SEO validated for ${routes.length} static Portuguese pages.`);
