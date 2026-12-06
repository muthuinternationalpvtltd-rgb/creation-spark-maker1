import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ProductCard, PageHero, Reveal, CTASection } from "@/components/site";
import { products, brandsList, images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X, Search } from "lucide-react";

export const Route = createFileRoute("/products/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    filter?: string | undefined;
    brand?: string | undefined;
    category?: string | undefined;
    search?: string | undefined;
  } => {
    const out: {
      filter?: string | undefined;
      brand?: string | undefined;
      category?: string | undefined;
      search?: string | undefined;
    } = {};
    if (typeof search["filter"] === "string" && search["filter"]) {
      out.filter = search["filter"];
    }
    if (typeof search["brand"] === "string" && search["brand"]) {
      out.brand = search["brand"];
    }
    if (typeof search["category"] === "string" && search["category"]) {
      out.category = search["category"];
    }
    if (typeof search["search"] === "string" && search["search"]) {
      out.search = search["search"];
    }
    return out;
  },
  head: () =>
    buildSeoHead({
      title: "Kidswear Product Catalogue | Muthu International Private Limited",
      description:
        "Browse Muthu International Private Limited's complete children's garment catalogue across Kids Korner, X-Zone, H&D Club, and Boy Munna.",
      path: "/products",
      ogTitle: "Kidswear Product Catalogue | Muthu International Private Limited",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
      ],
    }),
  component: ProductsPage,
});

function ProductsPage() {
  const searchParams = Route.useSearch();

  // Filter States
  const [selectedBrand, setSelectedBrand] = useState<string>(searchParams.brand || "All");
  const [selectedGender, setSelectedGender] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.category
      ? searchParams.category === "t-shirts"
        ? "T-Shirts"
        : searchParams.category === "sleepwear"
          ? "Sleepwear"
          : searchParams.category === "joggers"
            ? "Joggers"
            : searchParams.category
      : "All",
  );
  const [selectedSize, setSelectedSize] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.search || "");
  const [sortBy, setSortBy] = useState<string>("featured");

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available Sizes in catalog
  const allSizes = ["12–18M", "2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–12Y", "13–14Y"];

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesBrand = p.brandName.toLowerCase().includes(q);
        const matchesCategory = p.category.toLowerCase().includes(q);
        const matchesTags = p.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesTags) return false;
      }

      if (selectedBrand !== "All" && p.brandId !== selectedBrand) return false;

      if (selectedGender !== "All") {
        if (selectedGender === "Boys" && p.gender !== "Boys" && p.gender !== "Unisex") return false;
        if (selectedGender === "Girls" && p.gender !== "Girls" && p.gender !== "Unisex")
          return false;
      }

      if (selectedCategory !== "All") {
        const cat = selectedCategory.toLowerCase();
        const matches =
          p.category.toLowerCase().includes(cat) ||
          p.tags.some((t) => t.toLowerCase().includes(cat));
        if (!matches) return false;
      }

      if (selectedSize !== "All") {
        const hasSize = p.variants?.some((v) => v.size.includes(selectedSize));
        if (!hasSize) return false;
      }

      return true;
    });
  }, [searchQuery, selectedBrand, selectedGender, selectedCategory, selectedSize]);

  // Sort logic (B2B catalogue ordering)
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "brand") return a.brandName.localeCompare(b.brandName);
      return 0;
    });
  }, [filteredProducts, sortBy]);

  const resetFilters = () => {
    setSelectedBrand("All");
    setSelectedGender("All");
    setSelectedCategory("All");
    setSelectedSize("All");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedBrand !== "All" ||
    selectedGender !== "All" ||
    selectedCategory !== "All" ||
    selectedSize !== "All" ||
    searchQuery.trim().length > 0;

  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Tirupur Garment Manufacturing Catalogue"
        title="Kidswear Product"
        accentTitle="Catalogue."
        text="Crafted in 100% combed cotton across our two Tirupur factories. Explore silhouettes from Kids Korner, X-Zone, H&D Club, and Boy Munna for wholesale supply and private label manufacturing."
        image={images.editorial}
        imageAlt="Muthu International kidswear product catalogue across four brands"
        imagePosition="top"
        primaryAction={{ label: "Get Manufacturing Quote", to: "/request-quote" }}
        secondaryAction={{ label: "Wholesale & B2B Enquiries", to: "/wholesale" }}
      />

      {/* Horizontal 4-Brand Filter Bar */}
      <section className="border-b border-[#D8D2C5] bg-white py-5">
        <div className="page-shell">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "All", name: "All Brands" },
              { id: "kids-korner", name: "Kids Korner (Everyday)" },
              { id: "x-zone", name: "X-Zone (Athleisure)" },
              { id: "hd-club", name: "H&D Club (Boutique)" },
              { id: "boy-munna", name: "Boy Munna (Character)" },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBrand(b.id)}
                className={`rounded-lg px-4 py-2 text-xs font-bold uppercase transition-all duration-200 border ${
                  selectedBrand === b.id
                    ? "border-[#226192] bg-[#226192] text-white shadow-sm"
                    : "border-[#D8D2C5] bg-[#EAE6DE]/50 text-[#252525] hover:border-[#226192]"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CATALOGUE LAYOUT ═══ */}
      <section className="py-12 sm:py-16">
        <div className="page-shell">
          {/* Top Control Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#226192]/20 pb-6 mb-8">
            {/* Search Input */}
            <div className="flex items-center gap-2 rounded-lg border border-[#226192]/25 bg-[#FFFFFF] px-3 py-2 flex-1 max-w-md transition-colors focus-within:border-[#226192]">
              <Search className="size-4 text-[#226192]" />
              <input
                type="text"
                placeholder="Search styles, brands, or fabrics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-[#252525] placeholder:text-[#252525]/55 outline-none"
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery("")}>
                  <X className="size-3 text-[#252525]/50" />
                </button>
              )}
            </div>

            {/* Mobile Filter Button & Sorting */}
            <div className="flex items-center gap-3 justify-between md:justify-end">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="flex items-center gap-1.5 rounded-lg border border-[#226192] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold uppercase text-[#226192] md:hidden"
              >
                <SlidersHorizontal className="size-3.5" />
                <span>Filters {hasActiveFilters && "•"}</span>
              </button>

              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-[#252525]/70 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-[#226192]/30 bg-[#FFFFFF] px-3 py-2 font-bold text-[#226192] focus:outline-none focus:border-[#226192]"
                >
                  <option value="featured">Featured Styles</option>
                  <option value="name-asc">Style Name: A to Z</option>
                  <option value="name-desc">Style Name: Z to A</option>
                  <option value="brand">Brand Name</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-10 md:grid-cols-[260px_1fr] items-start">
            {/* ═══ LEFT SIDEBAR FILTERS ═══ */}
            <aside
              className={`space-y-6 md:block ${
                mobileFilterOpen ? "fixed inset-0 z-50 overflow-y-auto bg-[#EAE6DE] p-6" : "hidden"
              }`}
            >
              {mobileFilterOpen && (
                <div className="flex items-center justify-between border-b border-[#226192]/20 pb-4 mb-4 md:hidden">
                  <h3 className="text-lg font-bold uppercase text-[#226192]">Filter Products</h3>
                  <button type="button" onClick={() => setMobileFilterOpen(false)}>
                    <X className="size-5" />
                  </button>
                </div>
              )}

              {hasActiveFilters && (
                <div className="flex items-center justify-between rounded-xl border border-[#EF8557] bg-[#FFFFFF] p-2.5">
                  <span className="text-xs font-bold text-[#EF8557]">Filters Applied</span>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-bold text-[#226192] hover:underline"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {/* Brand Filter */}
              <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-4 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#226192] border-b border-[#226192]/10 pb-2">
                  Brand Portfolio
                </h4>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="brand"
                      checked={selectedBrand === "All"}
                      onChange={() => setSelectedBrand("All")}
                      className="accent-[#226192]"
                    />
                    <span>All 4 Brands ({products.length})</span>
                  </label>
                  {brandsList.map((b) => (
                    <label key={b.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="brand"
                        checked={selectedBrand === b.id}
                        onChange={() => setSelectedBrand(b.id)}
                        className="accent-[#226192]"
                      />
                      <span className="font-medium text-[#252525]">
                        {b.name} ({products.filter((p) => p.brandId === b.id).length})
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Gender Filter */}
              <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-4 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#226192] border-b border-[#226192]/10 pb-2">
                  Gender &amp; Category
                </h4>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  {["All", "Boys", "Girls"].map((g) => (
                    <label key={g} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        checked={selectedGender === g}
                        onChange={() => setSelectedGender(g)}
                        className="accent-[#226192]"
                      />
                      <span>{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-4 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#226192] border-b border-[#226192]/10 pb-2">
                  Garment Silhouette
                </h4>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  {[
                    "All",
                    "T-Shirts",
                    "Co-Ord Sets",
                    "Sleepwear",
                    "Shorts",
                    "Joggers",
                    "Polos",
                  ].map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="accent-[#226192]"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-4 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#226192] border-b border-[#226192]/10 pb-2">
                  Size / Age Range
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSize("All")}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-bold border transition-colors ${
                      selectedSize === "All"
                        ? "bg-[#226192] text-[#FFFFFF] border-[#226192]"
                        : "border-[#226192]/20 bg-[#EAE6DE]/50 text-[#226192]"
                    }`}
                  >
                    All
                  </button>
                  {allSizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold border transition-colors ${
                        selectedSize === s
                          ? "bg-[#226192] text-[#FFFFFF] border-[#226192]"
                          : "border-[#226192]/20 bg-[#FFFFFF] text-[#252525] hover:border-[#EF8557]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {mobileFilterOpen && (
                <Button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full rounded-lg bg-[#226192] text-xs font-bold uppercase text-[#FFFFFF]"
                >
                  Apply Filters ({sortedProducts.length} Results)
                </Button>
              )}
            </aside>

            {/* ═══ RIGHT PRODUCT GRID ═══ */}
            <main>
              <div className="mb-4 flex items-center justify-between text-sm text-[#252525]/75">
                <span>
                  Showing <strong className="text-[#226192]">{sortedProducts.length}</strong> styles
                  across our 4 brands
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[#EF8557] font-semibold hover:underline"
                  >
                    Reset All Filters
                  </button>
                )}
              </div>

              {sortedProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-16 text-center shadow-sm">
                  <p className="text-lg font-bold text-[#226192]">
                    No garments match your selected filters.
                  </p>
                  <p className="mt-2 text-sm text-[#252525]/75">
                    Try broadening your brand, size, or category choices.
                  </p>
                  <Button
                    onClick={resetFilters}
                    className="mt-6 rounded-lg bg-[#226192] text-xs font-bold uppercase text-[#FFFFFF] hover:bg-[#EF8557]"
                  >
                    Reset Filters
                  </Button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
