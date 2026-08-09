import { createFileRoute } from "@tanstack/react-router";
import { catalog } from "@/data/catalog";
import { SITE_URL } from "@/lib/site";

function buildSitemap() {
  const staticPaths = [
    "/",
    "/explore",
    "/collection",
    "/news",
    "/creator",
    "/auth",
    "/profile",
    "/settings",
  ];
  const urls = [
    ...staticPaths.map((p) => ({ loc: `${SITE_URL}${p}`, priority: p === "/" ? "1.0" : "0.8" })),
    ...catalog.map((a) => ({ loc: `${SITE_URL}/anime/${a.id}`, priority: "0.6" })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><priority>${u.priority}</priority></url>`)
    .join("\n")}\n</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});