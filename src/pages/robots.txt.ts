const FALLBACK_SITE = "https://portfolio-blue-omega-64.vercel.app";

export function GET({ site: astroSite }: { site?: URL }): Response {
  const base = (astroSite?.toString() ?? FALLBACK_SITE).replace(/\/$/, "");
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
