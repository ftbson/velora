import { productsData, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { companyConfig, getSiteUrl } from "@/config/company";
import type { Metadata } from "next";

const c = companyConfig;
const siteUrl = c.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Alle Produkte",
  description: "Entdecken Sie das komplette VELORA Sortiment: E-Bikes, Fahrräder, Zubehör, Bekleidung und Kinderfahrräder. Kostenloser Versand Schweiz & Liechtenstein.",
  alternates: {
    canonical: `${siteUrl}/produkte`,
  },
  openGraph: {
    title: "Alle Produkte",
    description: "VELORA – Komplettes Sortiment an E-Bikes, Fahrrädern, Zubehör und Bekleidung. Kostenloser Versand Schweiz & Liechtenstein.",
    url: `${siteUrl}/produkte`,
    siteName: c.brandName,
    type: "website",
    locale: "de_CH",
    images: [
      {
        url: `${siteUrl}/img/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "VELORA Produktkatalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alle Produkte",
    description: "VELORA – Komplettes Sortiment. Kostenloser Versand Schweiz & Liechtenstein.",
    images: [`${siteUrl}/img/og-default.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD BreadcrumbList for the products page
function generateProductsBreadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Startseite",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: `${siteUrl}/produkte`,
      },
    ],
  };
}

// JSON-LD ItemList for products
function generateProductsItemListJsonLd() {
  const publishedProducts = productsData.filter((p) => !p.isDraft);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "VELORA Produktkatalog",
    description: "Alle verfügbaren Produkte bei VELORA",
    numberOfItems: publishedProducts.length,
    itemListElement: publishedProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.title,
        url: `${siteUrl}/produkt/${product.id}`,
        image: product.image ? `${siteUrl}${product.image}` : undefined,
        brand: {
          "@type": "Brand",
          name: product.brand,
        },
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "CHF",
          availability: product.isDraft
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
          url: `${siteUrl}/produkt/${product.id}`,
        },
      },
    })),
  };
}

export default function ProductsPage() {
  const publishedProducts = productsData.filter((p) => !p.isDraft);

  const breadcrumbJsonLd = generateProductsBreadcrumbJsonLd();
  const itemListJsonLd = generateProductsItemListJsonLd();

  return (
    <main className="catalog-page">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <header className="catalog-heading">
        <p className="storefront-eyebrow">UNSER SORTIMENT</p>
        <h1>Alle Produkte</h1>
        <p>{publishedProducts.length} Produkte verfügbar</p>
      </header>

      <div className="storefront-product-grid">
        {publishedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="storefront-actions">
        <a href="/kategorie" className="storefront-secondary-link">
          Nach Kategorien filtern
        </a>
      </div>
    </main>
  );
}