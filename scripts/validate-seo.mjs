import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = process.cwd();
const CANONICAL_DOMAIN = "https://muthu-international-private-limited.com";

// Colors for terminal output
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const BLUE = "\x1b[34m";
const RESET = "\x1b[0m";

let passCount = 0;
let failCount = 0;
let warnCount = 0;

function assert(condition, message, warnOnly = false) {
  if (condition) {
    passCount++;
    console.log(`  ${GREEN}✓${RESET} ${message}`);
  } else if (warnOnly) {
    warnCount++;
    console.log(`  ${YELLOW}⚠ WARNING:${RESET} ${message}`);
  } else {
    failCount++;
    console.log(`  ${RED}✗ FAILED:${RESET} ${message}`);
  }
}

console.log(`${BLUE}====================================================${RESET}`);
console.log(`${BLUE}  MUTHU INTERNATIONAL - COMPREHENSIVE SEO VALIDATOR  ${RESET}`);
console.log(`${BLUE}====================================================${RESET}\n`);

// ─────────────────────────────────────────────────────────────
// 1. ROBOTS.TXT AUDIT
// ─────────────────────────────────────────────────────────────
console.log(`${BLUE}[1/6] Auditing public/robots.txt...${RESET}`);
const robotsPath = path.join(ROOT_DIR, "public", "robots.txt");
assert(fs.existsSync(robotsPath), "robots.txt exists in public/ directory");
const robotsContent = fs.readFileSync(robotsPath, "utf8");

assert(
  robotsContent.includes(`Sitemap: ${CANONICAL_DOMAIN}/sitemap.xml`),
  `robots.txt declares canonical sitemap directive (${CANONICAL_DOMAIN}/sitemap.xml)`,
);
assert(robotsContent.includes("Disallow: /admin"), "robots.txt disallows /admin");
assert(robotsContent.includes("Disallow: /account"), "robots.txt disallows /account");
assert(robotsContent.includes("Disallow: /cart"), "robots.txt disallows /cart");
assert(robotsContent.includes("Disallow: /checkout"), "robots.txt disallows /checkout");
assert(robotsContent.includes("Allow: /"), "robots.txt permits crawling of public content");
assert(!robotsContent.includes("Disallow: /products"), "robots.txt does not disallow products");
assert(!robotsContent.includes("Disallow: /brands"), "robots.txt does not disallow brands");

// ─────────────────────────────────────────────────────────────
// 2. SITEMAP.XML AUDIT
// ─────────────────────────────────────────────────────────────
console.log(`\n${BLUE}[2/6] Auditing public/sitemap.xml...${RESET}`);
const sitemapPath = path.join(ROOT_DIR, "public", "sitemap.xml");
assert(fs.existsSync(sitemapPath), "sitemap.xml exists in public/ directory");
const sitemapContent = fs.readFileSync(sitemapPath, "utf8");

assert(
  sitemapContent.startsWith('<?xml version="1.0" encoding="UTF-8"?>'),
  "sitemap has valid XML declaration",
);
assert(
  sitemapContent.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'),
  "sitemap has standard urlset namespace",
);
assert(sitemapContent.trim().endsWith("</urlset>"), "sitemap properly closes </urlset>");

const sitemapUrls = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert(
  sitemapUrls.length === 39,
  `sitemap.xml contains exactly 39 URLs (found ${sitemapUrls.length})`,
);

// Check canonical domain for all URLs
const nonCanonicalUrls = sitemapUrls.filter((u) => !u.startsWith(CANONICAL_DOMAIN));
assert(
  nonCanonicalUrls.length === 0,
  `All sitemap URLs use canonical hostname (${CANONICAL_DOMAIN})`,
);

// Check no private routes in sitemap
const privateInSitemap = sitemapUrls.filter(
  (u) =>
    u.includes("/admin") ||
    u.includes("/account") ||
    u.includes("/cart") ||
    u.includes("/checkout"),
);
assert(
  privateInSitemap.length === 0,
  "No private routes (/admin, /account, /cart, /checkout) in sitemap",
);

// Check all 4 sub-brand pages exist
const expectedBrands = ["kids-korner", "x-zone", "hd-club", "boy-munna"];
for (const b of expectedBrands) {
  assert(
    sitemapUrls.includes(`${CANONICAL_DOMAIN}/brands/${b}`),
    `sitemap includes brand page: /brands/${b}`,
  );
}

// Check all 3 collections exist
const expectedCollections = ["spring-summer", "new-developments", "autumn-winter"];
for (const c of expectedCollections) {
  assert(
    sitemapUrls.includes(`${CANONICAL_DOMAIN}/collections/${c}`),
    `sitemap includes collection page: /collections/${c}`,
  );
}

// Check all 18 product pages exist
const expectedProducts = [
  "kids-korner-dinosaur-tee",
  "signature-boys-tee",
  "embroidered-girls-tee",
  "cotton-sleepwear-set",
  "everyday-kids-shorts",
  "girls-paijama",
  "classic-cotton-polo",
  "relaxed-cotton-jogger",
  "everyday-kids-hoodie",
  "organic-everyday-pullover",
  "atelier-embroidered-set",
  "botanical-coord-set",
  "textured-overshirt",
  "botanical-pinafore-dress",
  "boy-munna-character-set",
  "boy-munna-adventure-tee",
  "resort-printed-cabana-set",
  "cotton-baby-bodysuit",
];
for (const p of expectedProducts) {
  assert(
    sitemapUrls.includes(`${CANONICAL_DOMAIN}/products/${p}`),
    `sitemap includes product page: /products/${p}`,
  );
}

// Check all 14 core routes exist
const expectedCore = [
  "/",
  "/about",
  "/brands",
  "/collections",
  "/products",
  "/manufacturing",
  "/oem-private-label",
  "/quality",
  "/design-development",
  "/sustainability",
  "/gallery",
  "/wholesale",
  "/request-quote",
  "/contact",
];
for (const cr of expectedCore) {
  const target = `${CANONICAL_DOMAIN}${cr === "/" ? "/" : cr}`;
  assert(sitemapUrls.includes(target), `sitemap includes core page: ${cr}`);
}

// ─────────────────────────────────────────────────────────────
// 3. VERCEL & SERVER REDIRECT AUDIT
// ─────────────────────────────────────────────────────────────
console.log(`\n${BLUE}[3/6] Auditing Canonical Redirects & Server Configuration...${RESET}`);
const vercelConfigPath = path.join(ROOT_DIR, "vercel.json");
assert(fs.existsSync(vercelConfigPath), "vercel.json exists");
const vercelConfig = JSON.parse(fs.readFileSync(vercelConfigPath, "utf8"));
assert(Array.isArray(vercelConfig.redirects), "vercel.json defines redirects array");
const wwwRedirect = vercelConfig.redirects?.find((r) =>
  r.has?.some((h) => h.value === "www.muthu-international-private-limited.com"),
);
assert(Boolean(wwwRedirect), "vercel.json configures www -> non-www redirect rule");
assert(wwwRedirect?.permanent === true, "vercel.json www redirect is permanent (308/301)");

const serverTsPath = path.join(ROOT_DIR, "src", "server.ts");
const serverTsContent = fs.readFileSync(serverTsPath, "utf8");
assert(
  serverTsContent.includes('url.hostname === "www.muthu-international-private-limited.com"'),
  "src/server.ts enforces server-level hostname canonicalization redirect",
);
assert(
  serverTsContent.includes('url.pathname === "/sitemap.xml"'),
  "src/server.ts handles /sitemap.xml dynamic requests",
);

// ─────────────────────────────────────────────────────────────
// 4. METADATA & ON-PAGE SEO AUDIT
// ─────────────────────────────────────────────────────────────
console.log(`\n${BLUE}[4/6] Auditing Route Metadata & Private Routes...${RESET}`);

// Check private routes have noindex: true and retail shopping routes are removed
const privateFiles = ["src/routes/admin.tsx"];
for (const pf of privateFiles) {
  const code = fs.readFileSync(path.join(ROOT_DIR, pf), "utf8");
  assert(code.includes("noindex: true"), `${pf} specifies noindex: true`);
}

const removedRetailRoutes = [
  "src/routes/account.tsx",
  "src/routes/cart.tsx",
  "src/routes/checkout.tsx",
];
for (const rr of removedRetailRoutes) {
  assert(!fs.existsSync(path.join(ROOT_DIR, rr)), `${rr} retail shopping route is removed`);
}

// Check public routes do NOT have noindex: true
const publicRouteFiles = [
  "src/routes/index.tsx",
  "src/routes/about.tsx",
  "src/routes/brands.index.tsx",
  "src/routes/brands.$slug.tsx",
  "src/routes/collections.index.tsx",
  "src/routes/collections.$slug.tsx",
  "src/routes/products.index.tsx",
  "src/routes/products.$slug.tsx",
  "src/routes/manufacturing.tsx",
  "src/routes/oem-private-label.tsx",
  "src/routes/quality.tsx",
  "src/routes/design-development.tsx",
  "src/routes/sustainability.tsx",
  "src/routes/gallery.tsx",
  "src/routes/wholesale.tsx",
  "src/routes/request-quote.tsx",
  "src/routes/contact.tsx",
];
for (const prf of publicRouteFiles) {
  const code = fs.readFileSync(path.join(ROOT_DIR, prf), "utf8");
  assert(!code.includes("noindex: true"), `${prf} does NOT have accidental noindex`);
}

// ─────────────────────────────────────────────────────────────
// 5. STRUCTURED DATA (JSON-LD) AUDIT
// ─────────────────────────────────────────────────────────────
console.log(
  `\n${BLUE}[5/6] Auditing Structured Data & Google Merchant Listing Compliance...${RESET}`,
);
const seoTsPath = path.join(ROOT_DIR, "src", "lib", "seo.ts");
const seoTsContent = fs.readFileSync(seoTsPath, "utf8");

assert(
  seoTsContent.includes("export function buildOrganizationJsonLd()"),
  "src/lib/seo.ts exports buildOrganizationJsonLd",
);
assert(
  seoTsContent.includes("export function buildWebSiteJsonLd()"),
  "src/lib/seo.ts exports buildWebSiteJsonLd",
);
assert(
  seoTsContent.includes("export function buildBrandJsonLd("),
  "src/lib/seo.ts exports buildBrandJsonLd",
);
assert(
  seoTsContent.includes("export function buildBrandCollectionJsonLd("),
  "src/lib/seo.ts exports buildBrandCollectionJsonLd for Brand category pages",
);
assert(
  seoTsContent.includes("export function buildCollectionPageJsonLd("),
  "src/lib/seo.ts exports buildCollectionPageJsonLd for Seasonal Collection pages",
);
assert(
  seoTsContent.includes("export function buildProductJsonLd("),
  "src/lib/seo.ts exports buildProductJsonLd for Product detail pages",
);

// CRITICAL GOOGLE SEARCH CONSOLE CHECK:
// Brand listing pages MUST NOT have @type: Product or @type: Offer nested in ItemList!
const brandsSlugPath = path.join(ROOT_DIR, "src", "routes", "brands.$slug.tsx");
const brandsSlugContent = fs.readFileSync(brandsSlugPath, "utf8");
assert(
  !brandsSlugContent.includes("buildBrandProductListJsonLd"),
  "brands.$slug.tsx no longer uses buildBrandProductListJsonLd (which nested Product/Offer)",
);
assert(
  brandsSlugContent.includes("buildBrandCollectionJsonLd"),
  "brands.$slug.tsx uses buildBrandCollectionJsonLd with clean CollectionPage/ItemList",
);

// Individual product pages MUST have Product schema without hidden ratings/offers
const productsSlugPath = path.join(ROOT_DIR, "src", "routes", "products.$slug.tsx");
const productsSlugContent = fs.readFileSync(productsSlugPath, "utf8");
assert(
  productsSlugContent.includes("buildProductJsonLd"),
  "products.$slug.tsx generates authoritative Product schema with buildProductJsonLd",
);
assert(
  !productsSlugContent.includes('alt=""'),
  "products.$slug.tsx thumbnails have descriptive alt text",
);
assert(
  !productsSlugContent.includes("Star") && !productsSlugContent.includes("ReviewsStore"),
  "products.$slug.tsx contains no product ratings or customer review sections",
);
assert(
  !productsSlugContent.includes("% OFF"),
  "products.$slug.tsx contains no promotional discount badges",
);

const siteComponentContent = fs.readFileSync(path.join(ROOT_DIR, "src", "components", "site.tsx"), "utf8");
assert(
  !siteComponentContent.includes("QuickViewModal") && !siteComponentContent.includes("CartStore"),
  "src/components/site.tsx contains no shopping cart or QuickViewModal code",
);
assert(
  !siteComponentContent.includes("group-hover:opacity-0") && !siteComponentContent.includes("alternate view"),
  "src/components/site.tsx ProductCard has no hover secondary-image swap",
);
assert(
  !siteComponentContent.includes("% OFF") && !siteComponentContent.includes("New Arrival"),
  "src/components/site.tsx ProductCard has no promotional badges",
);
assert(
  !siteComponentContent.includes("Star"),
  "src/components/site.tsx contains no star ratings",
);

// ─────────────────────────────────────────────────────────────
// 6. CONTENT DATA INTEGRITY
// ─────────────────────────────────────────────────────────────
console.log(`\n${BLUE}[6/6] Auditing Product Data Integrity...${RESET}`);
const contentPath = path.join(ROOT_DIR, "src", "lib", "content.ts");
const contentCode = fs.readFileSync(contentPath, "utf8");

// Verify prices are valid positive numbers and no 0 INR prices
const priceMatches = [...contentCode.matchAll(/price:\s*([0-9.]+)/g)].map((m) => Number(m[1]));
const invalidPrices = priceMatches.filter((p) => p <= 0 || isNaN(p));
assert(invalidPrices.length === 0, "All product prices are genuine positive numbers");

const mrpMatches = [...contentCode.matchAll(/mrp:\s*([0-9.]+)/g)].map((m) => Number(m[1]));
const invalidMrp = mrpMatches.filter((m) => m <= 0 || isNaN(m));
assert(invalidMrp.length === 0, "All product MRPs are genuine positive numbers");

// ─────────────────────────────────────────────────────────────
// FINAL AUDIT SUMMARY
// ─────────────────────────────────────────────────────────────
console.log(`\n${BLUE}====================================================${RESET}`);
console.log(`${BLUE}                  AUDIT SUMMARY                     ${RESET}`);
console.log(`${BLUE}====================================================${RESET}`);
console.log(`  Passed Checks:   ${GREEN}${passCount}${RESET}`);
console.log(`  Warnings:        ${YELLOW}${warnCount}${RESET}`);
console.log(`  Failed Checks:   ${failCount === 0 ? GREEN : RED}${failCount}${RESET}`);

if (failCount > 0) {
  console.log(`\n${RED}✘ Audit failed with ${failCount} errors.${RESET}`);
  process.exit(1);
} else {
  console.log(`\n${GREEN}✔ ALL AUDIT CHECKS PASSED PERFECTLY.${RESET}\n`);
}
