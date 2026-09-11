import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSiteUrl, canIndex } from "../lib/site.ts";
import { isNavigationItemActive } from "../lib/navigation.ts";
import { indexableRoutes } from "../lib/routes.ts";
import { navigation, projectCaseStudies } from "../content/portfolio.ts";

test("uses stable Vercel production address", () => {
  assert.equal(
    resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app" }),
    "https://portfolio.vercel.app",
  );
});
test("custom domain replaces Vercel address", () => {
  assert.equal(
    resolveSiteUrl({
      NEXT_PUBLIC_SITE_URL: "https://portfolio.example/",
      VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app",
    }),
    "https://portfolio.example",
  );
});
test("previews and local builds are not indexed", () => {
  assert.equal(canIndex({ NODE_ENV: "production" }), false);
  assert.equal(
    canIndex({
      NODE_ENV: "development",
      NEXT_PUBLIC_SITE_URL: "https://portfolio.example",
    }),
    false,
  );
  assert.equal(
    canIndex({
      NODE_ENV: "production",
      VERCEL_ENV: "preview",
      VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app",
    }),
    false,
  );
  assert.equal(
    canIndex({
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app",
    }),
    true,
  );
});
test("rejects malformed public origins", () => {
  for (const url of [
    "http://portfolio.example",
    "https://localhost",
    "https://127.0.0.1",
    "https://portfolio.example/path",
    "https://portfolio.example/?q=x",
    "https://user:pass@portfolio.example",
    "invalid",
  ]) {
    assert.throws(() => resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: url }));
  }
});

test("marks navigation sections active without matching similar prefixes", () => {
  assert.equal(isNavigationItemActive("/", "/"), true);
  assert.equal(isNavigationItemActive("/projetos/casarmt", "/projetos"), true);
  assert.equal(isNavigationItemActive("/projetos-extra", "/projetos"), false);
});

test("keeps the indexable route registry unique", () => {
  assert.equal(new Set(indexableRoutes).size, indexableRoutes.length);
  for (const { href } of navigation) assert.ok(indexableRoutes.includes(href));
  for (const { slug } of projectCaseStudies)
    assert.ok(indexableRoutes.includes(`/projetos/${slug}`));
});
