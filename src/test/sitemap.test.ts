import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("JASC sitemap", () => {
  it("includes the public landing page and excludes the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(["/"]);
  });

  it("uses the public domain without inventing modification dates", () => {
    const xml = sitemapXML("https://jascvidros.com.br", [{ path: "/" }]);
    expect(xml).toContain("<loc>https://jascvidros.com.br/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
});