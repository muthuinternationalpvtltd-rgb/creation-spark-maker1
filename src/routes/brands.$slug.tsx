import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Sparkles, ShieldCheck, Package } from "lucide-react";
import { useState } from "react";
import { PageHero, ProductCard, Reveal } from "@/components/site";
import { brandsList, getBrandById, products, images } from "@/lib/content";
import { buildSeoHead, buildBrandJsonLd, buildBrandCollectionJsonLd } from "@/lib/seo";

/* ── Brand-specific SEO metadata ─────────────────────────────── */
const brandSeo: Record<
  string,
  {
    title: string;
    description: string;
    ogTitle: string;
    keywords: string;
  }
> = {
  "kids-korner": {
    title: "Kids Korner – Everyday Cotton Kidswear | Muthu International Tirupur",
    description:
      "Explore Kids Korner, the flagship kidswear brand by Muthu International. Bio-washed combed cotton T-shirts, co-ord sets, night suits & shorts for boys and girls ages 2–14. Manufactured in Tirupur.",
    ogTitle: "Kids Korner – Comfortable Everyday Kidswear by Muthu International",
    keywords:
      "Kids Korner, kids korner kidswear, kids korner t-shirts, kids korner cotton clothing, kids korner Tirupur, kids korner Muthu International, boys t-shirts, girls t-shirts, children everyday wear, combed cotton kids clothing, bio-wash kidswear India",
  },
  "x-zone": {
    title: "X-Zone – Youth Athleisure & Streetwear Kidswear | Muthu International Tirupur",
    description:
      "Discover X-Zone athleisure kidswear by Muthu International. French terry joggers, sport polos, graphic hoodies & streetwear co-ords for active kids ages 6–16. Designed and manufactured in Tirupur.",
    ogTitle: "X-Zone – Athletic Streetwear for Active Kids by Muthu International",
    keywords:
      "X-Zone, X-Zone kidswear, X-Zone athleisure, X-Zone joggers, X-Zone streetwear, kids athletic wear, children sportswear, French terry kidswear, youth streetwear India, X-Zone Muthu International, Tirupur kids activewear",
  },
  "hd-club": {
    title: "H&D Club – Boutique Occasion Kidswear & Coordinates | Muthu International Tirupur",
    description:
      "Explore H&D Club boutique kidswear by Muthu International. Artisanal corduroy sets, botanical dresses, Cuban-collar resort sets & embroidered occasion wear for children ages 4–14, made in Tirupur.",
    ogTitle: "H&D Club – Refined Boutique Kidswear by Muthu International",
    keywords:
      "H&D Club, H&D Club kidswear, H and D Club, boutique kids clothing, corduroy kids sets, kids occasion wear, embroidered children clothing, Cuban collar kids, botanical dresses kids, H&D Club Muthu International, Tirupur boutique kidswear",
  },
  "boy-munna": {
    title: "Boy Munna – Original Character-Led Kids Clothing | Muthu International Tirupur",
    description:
      "Meet Boy Munna, the registered character kidswear brand by Muthu International. Original illustrated graphic tees, explorer co-ords, comic pajama sets & adventure shorts for children. Made in Tirupur.",
    ogTitle: "Boy Munna – Character Illustrated Kidswear by Muthu International",
    keywords:
      "Boy Munna, Boy Munna kidswear, Munna character clothing, kids graphic tees, character kids clothing, illustrated children wear, comic kids pajamas, explorer kids sets, Boy Munna Muthu International, Tirupur character kidswear",
  },
};

export const Route = createFileRoute("/brands/$slug")({
  loader: ({ params }) => {
    const brand = getBrandById(params.slug);
    if (!brand) throw notFound();
    return brand;
  },
  head: ({ loaderData, params }) => {
    const slug = loaderData?.slug ?? params.slug;
    const seo = brandSeo[slug];
    const brandProducts = loaderData ? products.filter((p) => p.brandId === loaderData.id) : [];

    return buildSeoHead({
      title:
        seo?.title ??
        (loaderData
          ? `${loaderData.name} Kidswear | Muthu International Private Limited`
          : "Brand Not Found | Muthu International Private Limited"),
      description:
        seo?.description ??
        loaderData?.description ??
        "Explore specialized kidswear collections manufactured by Muthu International Private Limited.",
      path: `/brands/${slug}`,
      ogTitle:
        seo?.ogTitle ??
        (loaderData
          ? `${loaderData.name} | Muthu International Private Limited`
          : "Muthu International Brand"),
      ...(loaderData?.bannerImage ? { ogImage: loaderData.bannerImage } : {}),
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Brands", path: "/brands" },
        ...(loaderData ? [{ name: loaderData.name, path: `/brands/${loaderData.slug}` }] : []),
      ],
      extraJsonLd: loaderData
        ? [
            buildBrandJsonLd(loaderData),
            ...(brandProducts.length > 0
              ? [buildBrandCollectionJsonLd(loaderData, brandProducts)]
              : []),
          ]
        : [],
    });
  },
  component: BrandLandingPage,
});

function BrandLandingPage() {
  const brand = Route.useLoaderData();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Kids Korner Lookbook Switcher State
  const [kidsKornerLook, setKidsKornerLook] = useState<"botanical" | "sunset">("botanical");

  // Boy Munna Costume Switcher State
  const [munnaCostume, setMunnaCostume] = useState<"safari" | "space" | "dino">("safari");

  // Products belonging to this brand
  const brandProducts = products.filter((p) => p.brandId === brand.id);

  // Categories available for this brand
  const categories = ["All", ...brand.featuredCategories];

  // Filtering
  const filteredProducts = brandProducts.filter((p) => {
    if (activeCategory === "All") return true;
    return (
      p.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(activeCategory.toLowerCase()))
    );
  });

  // Sorting (B2B catalogue order & alphabetical)
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "name-asc") return a.name.localeCompare(b.name);
    if (sortBy === "name-desc") return b.name.localeCompare(a.name);
    return 0;
  });

  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow={brand.role}
        title={brand.name}
        tagline={brand.tagline}
        text={brand.description}
        secondaryText={brand.story}
        image={brand.bannerImage}
        imageAlt={`${brand.name} kidswear collection by Muthu International – ${brand.positioning}`}
        imagePosition="top"
        backLink={{
          to: "/brands",
          label: "Back to Our Brands",
          meta: "Muthu International Portfolio",
        }}
        primaryAction={{ label: `Get Quote for ${brand.name}`, to: "/request-quote" }}
        secondaryAction={{ label: "Contact Our Team", to: "/contact" }}
      />

      {/* ═══ 2. KIDS KORNER OUTFIT-SWITCHING COORDINATOR ═══ */}
      {brand.id === "kids-korner" && (
        <section className="w-full py-16 px-4 sm:px-8 bg-white border-b border-[#D8D2C5]">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#EF8557]">
                  Collection Lookbook
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#226192] mt-1">
                  Kids Korner Coordinate Preview
                </h2>
              </div>
              <div className="flex items-center rounded-xl bg-[#EAE6DE] p-1 text-xs font-bold uppercase">
                <button
                  type="button"
                  onClick={() => setKidsKornerLook("botanical")}
                  className={`rounded-lg px-4 py-2 transition-all duration-200 ${
                    kidsKornerLook === "botanical"
                      ? "bg-[#226192] text-white shadow-sm"
                      : "text-[#252525] hover:text-[#226192]"
                  }`}
                >
                  Botanical Garden Co-ord
                </button>
                <button
                  type="button"
                  onClick={() => setKidsKornerLook("sunset")}
                  className={`rounded-lg px-4 py-2 transition-all duration-200 ${
                    kidsKornerLook === "sunset"
                      ? "bg-[#226192] text-white shadow-sm"
                      : "text-[#252525] hover:text-[#226192]"
                  }`}
                >
                  Sunset Ribbed Daywear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#F7F3EB] p-6 sm:p-8 border border-[#D8D2C5] shadow-sm">
              <div className="lg:col-span-7 aspect-[16/10] rounded-xl overflow-hidden bg-white shadow-md">
                <img
                  src={kidsKornerLook === "botanical" ? images.detail : images.printedSet}
                  alt={`Kids Korner ${kidsKornerLook === "botanical" ? "Botanical Summer Co-ord Set" : "Sunset Ribbed Daywear Set"} – combed cotton kidswear`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col gap-5">
                <span className="text-xs font-mono text-[#252525]/65 uppercase">
                  {kidsKornerLook === "botanical" ? "Style Ref: KK-CORD-881" : "Style Ref: KK-SUNSET-902"} ·
                  100% Combed Cotton
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#226192]">
                  {kidsKornerLook === "botanical"
                    ? "Botanical Summer Co-ord Set"
                    : "Sunset Ribbed Daywear Set"}
                </h3>
                <p className="text-base text-[#252525]/80 leading-relaxed">
                  {kidsKornerLook === "botanical"
                    ? "Smocked top and relaxed trouser set crafted in 100% bio-washed organic combed cotton with child-safe closures."
                    : "Ultra-breathable rib-knit tee and elasticated lounge bottoms crafted from 180 GSM bio-wash cotton for ages 2–14."}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/request-quote"
                    className="rounded-lg bg-[#226192] text-white px-6 py-3.5 text-xs uppercase tracking-widest font-bold hover:bg-[#EF8557] transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2 shadow-sm"
                  >
                    <span>Enquire About This Range</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    to="/wholesale"
                    className="rounded-lg border border-[#226192] bg-white text-[#226192] px-5 py-3.5 text-xs uppercase tracking-widest font-bold hover:border-[#EF8557] hover:text-[#EF8557] transition-all duration-300"
                  >
                    Wholesale Terms
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ 3. BOY MUNNA CHARACTER COSTUME SWITCHER ═══ */}
      {brand.id === "boy-munna" && (
        <section className="w-full bg-white py-16 px-4 sm:px-8 border-b border-[#D8D2C5]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#EF8557]">
                Original Character IP
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#226192] mt-1">
                Boy Munna Character Themes
              </h2>
              <p className="text-sm sm:text-base text-[#252525]/75 mt-1">
                Preview Munna&apos;s seasonal illustrated garment themes for wholesale &amp; retail
                distribution
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {(
                [
                  { id: "safari", label: "Safari Explorer" },
                  { id: "space", label: "Space Cadet" },
                  { id: "dino", label: "Dino Tracker" },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setMunnaCostume(c.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold uppercase transition-all duration-200 ${
                    munnaCostume === c.id
                      ? "bg-[#226192] text-white shadow-sm"
                      : "bg-[#F7F3EB] text-[#252525] hover:bg-[#EAE6DE]"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#F7F3EB] p-6 sm:p-8 border border-[#D8D2C5] shadow-sm">
              <div className="lg:col-span-7 aspect-[16/10] rounded-xl bg-white overflow-hidden shadow-md">
                <img
                  src={images.hero}
                  alt={`Boy Munna ${munnaCostume === "safari" ? "Jungle Safari" : munnaCostume === "space" ? "Rocket Launch" : "Dino Roar"} character kidswear outfit`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col justify-center">
                <span className="text-xs font-bold text-[#EF8557] uppercase tracking-wider">
                  Character Theme Capsule
                </span>
                <h3 className="text-2xl font-bold text-[#226192] mt-2">
                  {munnaCostume === "safari" && "Munna Jungle Safari Graphic Tee & Cargo Shorts"}
                  {munnaCostume === "space" && "Munna Rocket Launch Illustrated Playset"}
                  {munnaCostume === "dino" && "Munna Dino Roar Heavyweight Jogger Set"}
                </h3>
                <p className="text-base text-[#252525]/85 mt-3 leading-relaxed">
                  Engineered with 180 GSM combed organic cotton, adjustable waistbands, tagless
                  necklines, and vibrant AZO-free water-based eco-inks.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/request-quote"
                    className="rounded-lg bg-[#226192] hover:bg-[#EF8557] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Enquire About Boy Munna</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="rounded-lg border border-[#226192] bg-white text-[#226192] hover:border-[#EF8557] hover:text-[#EF8557] px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300"
                  >
                    Contact Our Team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ 4. 180 GSM BIO-WASH STANDARD & SPECIFICATIONS ═══ */}
      <section className="border-b border-[#D8D2C5] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="page-shell">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#D8D2C5] p-6 bg-[#F7F3EB] transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <ShieldCheck className="size-8 text-[#226192] mb-3" />
              <h4 className="text-lg font-bold text-[#226192]">180 GSM Bio-Wash Standard</h4>
              <p className="text-sm text-[#252525]/80 mt-2 leading-relaxed">
                Every fabric roll is enzyme-washed to remove impurities and surface lint, ensuring a
                soft, breathable touch against sensitive young skin.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D8D2C5] p-6 bg-[#F7F3EB] transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Sparkles className="size-8 text-[#EF8557] mb-3" />
              <h4 className="text-lg font-bold text-[#226192]">Zero-Rub Eco Inks</h4>
              <p className="text-sm text-[#252525]/80 mt-2 leading-relaxed">
                AZO-free water-based printing inks engineered to resist cracking, stiffness, and
                fading across repeated laundering cycles.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D8D2C5] p-6 bg-[#F7F3EB] transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Package className="size-8 text-[#226192] mb-3" />
              <h4 className="text-lg font-bold text-[#226192]">Tirupur Mill Direct Supply</h4>
              <p className="text-sm text-[#252525]/80 mt-2 leading-relaxed">
                Manufactured and dispatched from our integrated Tirupur facilities with organized
                carton kitting for wholesale and private-label partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. BRAND CATALOGUE BROWSING & FILTERS ═══ */}
      <section className="py-16 sm:py-24">
        <div className="page-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="label-track mb-1 flex items-center gap-2 text-[#EF8557]">
                <span className="size-1.5 rounded-full bg-[#EF8557]" />
                Product Catalogue
              </p>
              <h2 className="text-3xl font-bold uppercase text-[#226192]">
                {brand.name} Garment Range ({brandProducts.length} Styles)
              </h2>
            </div>

            {/* Sort Picker */}
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-[#252525]/70">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-[#D8D2C5] bg-[#FFFFFF] px-3 py-1.5 font-bold text-[#226192] focus:outline-none focus:border-[#226192] transition-colors"
              >
                <option value="featured">Featured Styles</option>
                <option value="name-asc">Style Name: A to Z</option>
                <option value="name-desc">Style Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#D8D2C5] pb-6 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold uppercase transition-all duration-200 ${
                  activeCategory === cat
                    ? "border border-[#226192] bg-[#226192] text-white shadow-sm"
                    : "border border-[#D8D2C5] bg-white text-[#252525] hover:border-[#226192]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid - Large Prominent Product Cards */}
          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {sortedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-[#252525]/70">
              <p className="text-base font-semibold">
                No garments match &ldquo;{activeCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-4 rounded-lg border border-[#226192] bg-[#226192] px-4 py-2 text-xs font-bold uppercase text-white hover:bg-[#EF8557] transition-all duration-300"
              >
                Show All {brand.name} Styles
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══ 6. EXPLORE OTHER BRANDS & PARENT COMPANY LINKS ═══ */}
      <section className="border-t border-[#D8D2C5] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="page-shell">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF8557]">
              Part of the Muthu International Brand Family
            </span>
            <h2 className="mt-2 text-2xl font-bold uppercase text-[#226192] sm:text-3xl">
              Explore Our Other Brands
            </h2>
            <p className="mt-2 mx-auto max-w-xl text-sm text-[#252525]/75">
              All four brands are designed, manufactured, and dispatched from Muthu International&apos;s
              integrated facilities in Tirupur, Tamil Nadu.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {brandsList
              .filter((b) => b.id !== brand.id)
              .map((otherBrand) => (
                <Link
                  key={otherBrand.id}
                  to="/brands/$slug"
                  params={{ slug: otherBrand.slug }}
                  className="group rounded-2xl border border-[#D8D2C5] bg-[#F7F3EB] overflow-hidden hover:border-[#226192] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EAE6DE]">
                    <img
                      src={otherBrand.bannerImage}
                      alt={otherBrand.name}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#EF8557]">
                        {otherBrand.role}
                      </span>
                      <h3 className="text-lg font-bold text-[#226192] mt-1 group-hover:text-[#EF8557] transition-colors">
                        {otherBrand.name}
                      </h3>
                      <p className="text-sm text-[#252525]/75 mt-1 leading-relaxed line-clamp-2">
                        {otherBrand.positioning}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 mt-4 text-xs font-bold uppercase tracking-wider text-[#226192] group-hover:text-[#EF8557] transition-colors">
                      View Collection <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#226192] hover:text-[#EF8557] transition-colors"
            >
              <ArrowLeft className="size-4" /> Back to Muthu International Homepage
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
