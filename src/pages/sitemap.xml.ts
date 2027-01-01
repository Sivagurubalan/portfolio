import { site } from "@/data/site";

const FALLBACK_SITE = "https://portfolio-blue-omega-64.vercel.app";

export function GET({ site: astroSite }: { site?: URL }): Response {
  const base = (astroSite?.toString() ?? FALLBACK_SITE).replace(/\/$/, "");
  const today = new Date().toISOString().slice(0, 10);

  const paths: Array<{ path: string; changefreq: string; priority: string }> = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    ...site.projects.map((project) => ({
      path: `/work/${project.slug}/`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  const urls = paths
    .map(
      ({ path, changefreq, priority }) => `  <url>
    <loc>${base}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
