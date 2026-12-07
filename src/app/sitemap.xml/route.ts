import { NextResponse } from "next/server";
import { companyConfig } from "@/config/company";
import { productsData } from "@/data/products";

const c = companyConfig;
const baseUrl = c.siteUrl.replace(/\/$/, "");

interface SitemapUrl {
  path: string;
  changefreq: string;
  priority: string;
  lastmod?: string;
}

export async function GET() {
  const staticPages: SitemapUrl[] = [
    { path: "", changefreq: "daily", priority: "1.0" },
    { path: "/produkte", changefreq: "daily", priority: "0.9" },
    { path: "/kategorie", changefreq: "weekly", priority: "0.8" },
    { path: "/kategorie/stadt", changefreq: "weekly", priority: "0.8" },
    { path: "/kategorie/trekking", changefreq: "weekly", priority: "0.8" },
    { path: "/kategorie/mountainbike", changefreq: "weekly", priority: "0.8" },
    { path: "/kategorie/zubehoer", changefreq: "weekly", priority: "0.8" },
    { path: "/kategorie/bekleidung", changefreq: "weekly", priority: "0.8" },
    { path: "/kategorie/kinder", changefreq: "weekly", priority: "0.8" },
    { path: "/ueber-uns", changefreq: "monthly", priority: "0.6" },
    { path: "/kontakt", changefreq: "monthly", priority: "0.6" },
    { path: "/legal/impressum", changefreq: "yearly", priority: "0.5" },
    { path: "/legal/terms", changefreq: "yearly", priority: "0.5" },
    { path: "/legal/privacy", changefreq: "yearly", priority: "0.5" },
    { path: "/legal/cookies", changefreq: "yearly", priority: "0.5" },
    { path: "/legal/versand-retouren", changefreq: "monthly", priority: "0.6" },
  ];

  // Add product URLs from data (public products only) with real lastmod if available
  const productUrls = productsData
    .filter((p) => !p.isDraft)
    .map((product) => ({
      path: `/produkt/${product.id}`,
      changefreq: "weekly",
      priority: "0.9",
      lastmod: (product as any).updatedAt ? new Date((product as any).updatedAt).toISOString().split("T")[0] : undefined,
    }));

  const allUrls = [...staticPages, ...productUrls];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${allUrls
    .map((item) => {
      const url = `${baseUrl}${item.path}`;
      const lastmod = item.lastmod || new Date().toISOString().split("T")[0];
      const isProduct = item.path.startsWith("/produkt/");
      const isCategory = item.path.startsWith("/kategorie/") && item.path !== "/kategorie";
      const changefreq = item.changefreq;
      const priority = item.priority;

      return `
    <url>
      <loc>${url}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>${changefreq}</changefreq>
      <priority>${priority}</priority>
      <xhtml:link rel="alternate" hreflang="de-CH" href="${url}" />
    </url>`;
    })
    .join("")}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}