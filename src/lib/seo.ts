import {
  COMPANY_ADDRESS_LINE1,
  COMPANY_NAME,
  COMPANY_OWNER_EMAIL,
  COMPANY_PRIMARY_MOBILE,
  brandsList,
} from "./ecommerce";
import { collections, products, type Product } from "./content";

export const SITE_URL = "https://muthu-international-private-limited.com";
export const SITE_NAME = COMPANY_NAME;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/hero-studio.jpg`;

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "");
}

export function getCanonicalUrl(path: string): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return DEFAULT_OG_IMAGE;
  if (urlOrPath.startsWith("http://") || urlOrPath.startsWith("https://")) return urlOrPath;
  const normalized = urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`;
  return `${SITE_URL}${normalized}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    legalName: "Muthu International Private Limited",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    email: COMPANY_OWNER_EMAIL,
    telephone: COMPANY_PRIMARY_MOBILE,
    foundingDate: "2000",
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_ADDRESS_LINE1,
      addressLocality: "Tiruppur",
      addressRegion: "Tamil Nadu",
      postalCode: "641603",
      addressCountry: "IN",
    },
    sameAs: ["https://muthu-international-private-limited.com"],
    brand: brandsList.map((b) => ({
      "@type": "Brand",
      "@id": `${getCanonicalUrl(`/brands/${b.slug}`)}#brand`,
      name: b.name,
      url: getCanonicalUrl(`/brands/${b.slug}`),
      description: b.description,
    })),
  };
}

export function buildBrandJsonLd(brand: (typeof brandsList)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    "@id": `${getCanonicalUrl(`/brands/${brand.slug}`)}#brand`,
    name: brand.name,
    url: getCanonicalUrl(`/brands/${brand.slug}`),
    description: brand.description,
    slogan: brand.tagline,
    logo: `${SITE_URL}/favicon.svg`,
    manufacturer: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

/**
 * Generates Schema.org CollectionPage & ItemList markup for Brand category/catalog pages.
 * Replaces invalid nested Product/Offer markup to completely eliminate Google Merchant Listing errors on listing pages.
 */
export function buildBrandCollectionJsonLd(
  brand: (typeof brandsList)[number],
  brandProducts: {
    name: string;
    slug: string;
    description?: string;
  }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${getCanonicalUrl(`/brands/${brand.slug}`)}#collectionpage`,
    name: `${brand.name} Kidswear Collection`,
    url: getCanonicalUrl(`/brands/${brand.slug}`),
    description: brand.description,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
    about: {
      "@id": `${getCanonicalUrl(`/brands/${brand.slug}`)}#brand`,
    },
    mainEntity: {
      "@type": "ItemList",
      name: `${brand.name} Kidswear Garments`,
      description: brand.description,
      url: getCanonicalUrl(`/brands/${brand.slug}`),
      numberOfItems: brandProducts.length,
      itemListElement: brandProducts.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: getCanonicalUrl(`/products/${p.slug}`),
      })),
    },
  };
}

/**
 * Generates Schema.org CollectionPage & ItemList markup for Seasonal Collection pages.
 */
export function buildCollectionPageJsonLd(
  collection: { name: string; slug: string; description: string },
  collectionProducts: { name: string; slug: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${getCanonicalUrl(`/collections/${collection.slug}`)}#collectionpage`,
    name: `${collection.name} Collection`,
    url: getCanonicalUrl(`/collections/${collection.slug}`),
    description: collection.description,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "ItemList",
      name: `${collection.name} Kidswear Products`,
      numberOfItems: collectionProducts.length,
      itemListElement: collectionProducts.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: getCanonicalUrl(`/products/${p.slug}`),
      })),
    },
  };
}

/**
 * Generates authoritative Schema.org Product structured data for individual product pages.
 * Supports Google Product Snippets with exact visible prices, ratings, availability, and SKUs.
 */
export function buildProductJsonLd(product: Product) {
  const imagesList = Array.from(
    new Set([
      toAbsoluteUrl(product.image),
      ...(product.galleryImages || []).map((img) => toAbsoluteUrl(img)),
    ]),
  ).filter(Boolean);

  const canonicalProductUrl = getCanonicalUrl(`/products/${product.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonicalProductUrl}#product`,
    name: product.name,
    url: canonicalProductUrl,
    image: imagesList.length > 1 ? imagesList : imagesList[0],
    description: product.description,
    sku: product.sku || product.slug,
    mpn: product.sku || product.slug,
    category: product.category,
    brand: {
      "@type": "Brand",
      "@id": `${getCanonicalUrl(`/brands/${product.brandId}`)}#brand`,
      name: product.brandName,
    },
    manufacturer: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
    offers: {
      "@type": "Offer",
      "@id": `${canonicalProductUrl}#offer`,
      url: canonicalProductUrl,
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      priceValidUntil: "2027-12-31",
      seller: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_NAME,
      },
    },
    ...(product.rating && product.reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
            bestRating: "5",
            worstRating: "1",
          },
        }
      : {}),
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: COMPANY_NAME,
    url: `${SITE_URL}/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export interface SeoHeadOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string | undefined;
  ogDescription?: string | undefined;
  ogType?: "website" | "article" | "product" | undefined;
  ogImage?: string | undefined;
  noindex?: boolean | undefined;
  breadcrumbs?: BreadcrumbItem[] | undefined;
  extraJsonLd?: Record<string, unknown>[] | undefined;
}

export function buildSeoHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogType = "website",
  ogImage,
  noindex = false,
  breadcrumbs,
  extraJsonLd,
}: SeoHeadOptions) {
  const canonicalUrl = getCanonicalUrl(path);
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDesc = ogDescription || description;
  const resolvedImage = toAbsoluteUrl(ogImage);

  const meta = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow",
    },
    { property: "og:title", content: resolvedOgTitle },
    { property: "og:description", content: resolvedOgDesc },
    { property: "og:type", content: ogType },
    { property: "og:url", content: canonicalUrl },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:image", content: resolvedImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: resolvedOgTitle },
    { name: "twitter:description", content: resolvedOgDesc },
    { name: "twitter:image", content: resolvedImage },
  ];

  const links = noindex ? [] : [{ rel: "canonical", href: canonicalUrl }];

  const jsonLdSchemas: Record<string, unknown>[] = [];
  if (breadcrumbs && breadcrumbs.length > 0) {
    jsonLdSchemas.push(buildBreadcrumbJsonLd(breadcrumbs));
  }
  if (extraJsonLd && extraJsonLd.length > 0) {
    jsonLdSchemas.push(...extraJsonLd);
  }

  const scripts = jsonLdSchemas.map((schema) => ({
    type: "application/ld+json",
    children: JSON.stringify(schema),
  }));

  return {
    meta,
    links,
    ...(scripts.length > 0 ? { scripts } : {}),
  };
}

export interface SitemapEntry {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

export const STATIC_PUBLIC_ROUTES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/brands", changefreq: "weekly", priority: "0.9" },
  { path: "/collections", changefreq: "weekly", priority: "0.9" },
  { path: "/products", changefreq: "weekly", priority: "0.9" },
  { path: "/manufacturing", changefreq: "monthly", priority: "0.8" },
  { path: "/oem-private-label", changefreq: "monthly", priority: "0.8" },
  { path: "/quality", changefreq: "monthly", priority: "0.8" },
  { path: "/design-development", changefreq: "monthly", priority: "0.8" },
  { path: "/sustainability", changefreq: "monthly", priority: "0.7" },
  { path: "/gallery", changefreq: "monthly", priority: "0.7" },
  { path: "/wholesale", changefreq: "monthly", priority: "0.8" },
  { path: "/request-quote", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function getPublicSitemapEntries(): SitemapEntry[] {
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const pushEntry = (entry: SitemapEntry) => {
    const normalized = normalizePath(entry.path);
    if (seen.has(normalized)) return;
    seen.add(normalized);
    entries.push({ ...entry, path: normalized });
  };

  for (const route of STATIC_PUBLIC_ROUTES) {
    pushEntry(route);
  }
  for (const brand of brandsList) {
    pushEntry({ path: `/brands/${brand.slug}`, changefreq: "weekly", priority: "0.9" });
  }
  for (const col of collections) {
    pushEntry({ path: `/collections/${col.slug}`, changefreq: "weekly", priority: "0.8" });
  }
  for (const prod of products) {
    pushEntry({ path: `/products/${prod.slug}`, changefreq: "weekly", priority: "0.8" });
  }

  return entries;
}

export function buildSitemapXml(lastmod = "2026-11-28"): string {
  const entries = getPublicSitemapEntries();
  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(getCanonicalUrl(entry.path))}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}
