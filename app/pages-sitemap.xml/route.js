import { livePages } from "@/libs/schedule";

// Páginas de servicio programadas (libs/schedule.js). Se regenera cada hora y
// solo lista las ya publicadas, igual que blog-sitemap.xml. next-sitemap lo
// enlaza desde el índice sitemap.xml.
export const revalidate = 3600;

const siteUrl = process.env.SITE_URL || "https://www.robotipy.com";

export function GET() {
  const entries = livePages().map((page) =>
    [
      "  <url>",
      `    <loc>${siteUrl}/es${page.path}</loc>`,
      `    <lastmod>${page.publishedAt}</lastmod>`,
      "  </url>",
    ].join("\n")
  );

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
