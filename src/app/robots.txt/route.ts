import { NextResponse } from "next/server";
import { companyConfig } from "@/config/company";

const c = companyConfig;
const baseUrl = c.siteUrl.replace(/\/$/, "");

export async function GET() {
  const robots = `# robots.txt for ${c.brandName}
# Generated automatically - ${new Date().toISOString().split("T")[0]}

# Allow all bots to crawl public content
User-agent: *
Allow: /

# Explicitly allow Googlebot and Googlebot-Image full access
User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

# Disallow private/admin areas only
Disallow: /admin/
Disallow: /api/auth/
Disallow: /api/admin/
Disallow: /api/account/
Disallow: /api/checkout/
Disallow: /api/orders/
Disallow: /konto/
Disallow: /warenkorb
Disallow: /wunschliste
Disallow: /anmelden
Disallow: /kasse
Disallow: /kasse/

# Allow product and category pages explicitly
Allow: /produkt/
Allow: /kategorie/
Allow: /produkte
Allow: /img/

# Sitemap
Sitemap: ${baseUrl}/sitemap.xml

# Host
Host: www.veloras.ch
`;

  return new NextResponse(robots, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}