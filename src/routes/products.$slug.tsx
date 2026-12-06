import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Ruler, Mail, MessageSquare } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { ProductCard, SizeGuideModal } from "@/components/site";
import { products, images, type ProductVariant } from "@/lib/content";
import { buildSeoHead, buildProductJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData, params }) =>
    buildSeoHead({
      title: loaderData
        ? `${loaderData.name} | ${loaderData.brandName} | Muthu International Private Limited`
        : "Product Not Found | Muthu International Private Limited",
      description:
        loaderData?.description ??
        "Explore kidswear garments manufactured by Muthu International Private Limited.",
      path: `/products/${loaderData?.slug ?? params.slug}`,
      ogTitle: loaderData?.name ?? "Muthu International Product",
      ogType: "product",
      ...(loaderData?.image ? { ogImage: loaderData.image } : {}),
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        ...(loaderData ? [{ name: loaderData.name, path: `/products/${loaderData.slug}` }] : []),
      ],
      ...(loaderData ? { extraJsonLd: [buildProductJsonLd(loaderData)] } : {}),
    }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const p = Route.useLoaderData();

  // All product images
  const allImages = useMemo(() => {
    return p.galleryImages && p.galleryImages.length > 0
      ? p.galleryImages
      : [p.image, images.detail, images.quality];
  }, [p.galleryImages, p.image]);
  const [selectedImage, setSelectedImage] = useState(allImages[0]);

  // Variant Selection (for previewing colourways, SKUs & size specs)
  const defaultVariant: ProductVariant = p.variants?.[0] || {
    id: "v-default",
    sku: p.sku,
    size: "4–5Y",
    colour: "Ocean Blue",
    colourHex: "#226192",
    stock: 12,
    price: p.price,
    mrp: p.mrp,
    image: p.image,
  };
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(defaultVariant);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setSelectedImage(allImages[0]);
    const firstVariant = p.variants?.[0];
    if (firstVariant) {
      setSelectedVariant(firstVariant);
    }
  }, [p.slug, allImages, p.variants]);

  const uniqueColours = Array.from(new Set(p.variants?.map((v) => v.colour) || []));
  const uniqueSizes = Array.from(new Set(p.variants?.map((v) => v.size) || []));

  const handleSelectColour = (col: string) => {
    const match =
      p.variants?.find((v) => v.colour === col && v.size === selectedVariant.size) ||
      p.variants?.find((v) => v.colour === col);
    if (match) {
      setSelectedVariant(match);
      if (match.image) setSelectedImage(match.image);
    }
  };

  const handleSelectSize = (size: string) => {
    const match =
      p.variants?.find((v) => v.size === size && v.colour === selectedVariant.colour) ||
      p.variants?.find((v) => v.size === size);
    if (match) {
      setSelectedVariant(match);
    }
  };

  // Related products from same brand or category
  const relatedProducts = products
    .filter(
      (other) =>
        other.slug !== p.slug && (other.brandId === p.brandId || other.gender === p.gender),
    )
    .slice(0, 3);

  return (
    <div className="product-detail-page bg-[#EAE6DE] text-[#252525]">
      {/* ═══ BREADCRUMB & BACK NAVIGATION ═══ */}
      <section className="bg-[#EAE6DE] pt-28 pb-16 sm:pb-24">
        <div className="page-shell">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-[#226192] hover:text-[#EF8557] transition-colors"
            >
              <ArrowLeft className="size-4" /> Back to Product Catalogue
            </Link>
            <div className="flex items-center gap-2 text-[#252525]/60">
              <Link to="/" className="hover:text-[#226192]">
                Home
              </Link>
              <span>/</span>
              <Link
                to="/brands/$slug"
                params={{ slug: p.brandId }}
                className="hover:text-[#226192] font-semibold text-[#EF8557]"
              >
                {p.brandName}
              </Link>
              <span>/</span>
              <span className="text-[#252525] font-semibold truncate max-w-[200px]">{p.name}</span>
            </div>
          </div>

          {/* ═══ TWO-COLUMN PRODUCT SHOWCASE LAYOUT ═══ */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* LEFT COLUMN: LARGE STABLE IMAGE GALLERY & THUMBNAILS */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-2 shadow-sm">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#EAE6DE]">
                  <img
                    src={selectedImage}
                    width={1024}
                    height={1280}
                    className="size-full object-cover object-top"
                    alt={p.name}
                  />
                </div>
              </div>

              {/* Thumbnails Row */}
              <div className="grid grid-cols-4 gap-3">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`cursor-pointer overflow-hidden rounded-xl border p-1 transition-all duration-200 ${
                      selectedImage === img
                        ? "border-[#EF8557] ring-2 ring-[#EF8557]"
                        : "border-[#226192]/20 bg-[#FFFFFF] hover:border-[#226192]"
                    }`}
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-[#EAE6DE]">
                      <img
                        src={img}
                        className="size-full object-cover object-top"
                        alt={`${p.name} - view ${i + 1}`}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: B2B GARMENT SPECIFICATIONS & ENQUIRY DESK */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
                {/* Brand & Style Code */}
                <div className="flex items-center justify-between border-b border-[#226192]/10 pb-3">
                  <Link
                    to="/brands/$slug"
                    params={{ slug: p.brandId }}
                    className="text-xs font-bold uppercase tracking-[0.18em] text-[#EF8557] hover:underline"
                  >
                    {p.brandName}
                  </Link>
                  <span className="text-[11px] font-mono text-[#252525]/65">
                    Style Code: {selectedVariant.sku}
                  </span>
                </div>

                {/* Product Title */}
                <h1 className="mt-3 text-2xl sm:text-3xl font-bold uppercase text-[#226192]">
                  {p.name}
                </h1>

                {/* Style Specifications Summary */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-y border-[#226192]/10 py-3 text-xs">
                  <span className="font-semibold text-[#226192]">Category:</span>
                  <span className="rounded-md border border-[#EF8557] bg-[#EF8557]/10 px-2.5 py-0.5 text-xs font-bold text-[#EF8557]">
                    {p.gender}
                  </span>
                  <span className="rounded-md border border-[#226192]/20 bg-[#EAE6DE]/50 px-2.5 py-0.5 text-xs font-semibold text-[#226192]">
                    {p.category}
                  </span>
                  <span className="text-xs text-[#252525]/70">
                    Tirupur Mill Quality · Age Group: {p.ageGroup}
                  </span>
                </div>

                {/* Colourway Preview Selector */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#226192]">
                    <span>
                      Available Colourway:{" "}
                      <strong className="text-[#EF8557]">{selectedVariant.colour}</strong>
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {uniqueColours.map((col) => {
                      const match = p.variants?.find((v) => v.colour === col);
                      const isSelected = selectedVariant.colour === col;
                      return (
                        <button
                          key={col}
                          type="button"
                          onClick={() => handleSelectColour(col)}
                          className={`rounded-lg flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                            isSelected
                              ? "border-[#226192] bg-[#226192] text-[#FFFFFF] shadow-sm"
                              : "border-[#226192]/20 bg-[#FFFFFF] text-[#252525] hover:border-[#EF8557]"
                          }`}
                        >
                          <span
                            className="size-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: match?.colourHex || "#226192" }}
                          />
                          <span>{col}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Range Selector & Size Guide */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#226192]">
                    <span>
                      Size Range:{" "}
                      <strong className="text-[#EF8557]">{selectedVariant.size}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="flex items-center gap-1 text-xs font-bold text-[#EF8557] hover:underline"
                    >
                      <Ruler className="size-3.5" />
                      <span>Size Chart</span>
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {uniqueSizes.map((s) => {
                      const isSelected = selectedVariant.size === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => handleSelectSize(s)}
                          className={`rounded-lg min-w-[52px] border px-3 py-2 text-xs font-bold transition-all duration-200 ${
                            isSelected
                              ? "border-[#226192] bg-[#226192] text-[#FFFFFF] shadow-sm"
                              : "border-[#226192]/20 bg-[#FFFFFF] text-[#226192] hover:border-[#EF8557]"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Manufacturing & B2B Enquiry Actions */}
                <div className="mt-6 space-y-3 border-t border-[#226192]/15 pt-5">
                  <div className="rounded-xl border border-[#226192]/20 bg-[#EAE6DE]/40 p-4 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#226192]">
                        Direct Factory &amp; B2B Sourcing
                      </span>
                      <span className="text-[10px] font-bold text-[#EF8557] uppercase tracking-wide">
                        Tirupur Integrated Facility
                      </span>
                    </div>
                    <p className="text-sm text-[#252525]/85 leading-relaxed">
                      Manufactured by Muthu International Private Limited (Est. 2000). Enquire
                      with our Tirupur team for wholesale pricing, custom OEM production runs, and
                      fabric specifications.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <Link
                      to="/request-quote"
                      className="rounded-lg flex items-center justify-center gap-2 border border-[#226192] bg-[#226192] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#18466b] transition-all duration-300"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="size-3.5" />
                    </Link>

                    <Link
                      to="/contact"
                      className="rounded-lg flex items-center justify-center gap-2 border border-[#EF8557] bg-[#EF8557] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#d97346] transition-all duration-300"
                    >
                      <Mail className="size-4" />
                      <span>Enquire About Product</span>
                    </Link>
                  </div>

                  <a
                    href={`https://wa.me/919787806802?text=${encodeURIComponent(`Hello Muthu International, I would like to enquire about ${p.name} (${p.brandName}) - Style Code: ${selectedVariant.sku}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg w-full flex items-center justify-center gap-2 border border-[#226192]/30 bg-[#FFFFFF] text-[#226192] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-[#226192] hover:bg-[#F7F3EB] transition-all duration-300"
                  >
                    <MessageSquare className="size-4 text-[#EF8557]" />
                    <span>WhatsApp Factory Desk: +91 97878 06802</span>
                  </a>
                </div>

                {/* Quality Guarantees */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#226192]/15 pt-4 text-sm text-[#252525]/85">
                  <div className="flex items-center gap-2">
                    <Check className="size-3.5 text-[#EF8557] shrink-0" />
                    <span>100% Combed Cotton</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-3.5 text-[#EF8557] shrink-0" />
                    <span>Nickel-Free Child Snaps</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-3.5 text-[#EF8557] shrink-0" />
                    <span>AZO-Free Certified Dyes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-3.5 text-[#EF8557] shrink-0" />
                    <span>OEM &amp; Bulk Supply</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ═══ SPECIFICATIONS, FABRIC & OEM SUPPLY DETAILS ═══ */}
          <div className="mt-16 border-t border-[#226192]/20 pt-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h2 className="text-xl font-bold uppercase text-[#226192]">
                    Product Description &amp; Craft
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#252525]/85">{p.description}</p>
                </div>

                <div>
                  <h2 className="text-xl font-bold uppercase text-[#226192]">
                    Technical Specifications
                  </h2>
                  <div className="mt-4 overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#FFFFFF]">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-[#226192]/10">
                        {p.specifications.map(([label, val]) => (
                          <tr key={label}>
                            <td className="p-3 font-bold text-[#226192] w-1/3 bg-[#EAE6DE]/30">
                              {label}
                            </td>
                            <td className="p-3 text-[#252525]/85">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-6 shadow-sm">
                  <h3 className="text-base font-bold uppercase text-[#226192]">
                    Fabric &amp; Wash Care
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#252525]/85">
                    <li>✦ Fabric: {p.fabric}</li>
                    <li>✦ Dyeing: {p.colours}</li>
                    <li>✦ Print / Craft: {p.print}</li>
                    <li>✦ Embroidery: {p.embroidery}</li>
                    <li>✦ Machine wash inside-out at 30°C on gentle cycle</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-6 shadow-sm">
                  <h3 className="text-base font-bold uppercase text-[#226192]">
                    Wholesale &amp; Private Label Options
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#252525]/85">
                    {p.customization}. Available for retail distributors, multi-brand outlets, and
                    OEM private-label runs directly from our Tirupur factories.
                  </p>
                  <div className="mt-4">
                    <Link
                      to="/oem-private-label"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#226192] hover:text-[#EF8557]"
                    >
                      <span>Explore OEM &amp; Private Label</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ═══ RELATED PRODUCTS / MORE FROM THIS BRAND ═══ */}
          {relatedProducts.length > 0 && (
            <div className="mt-20 border-t border-[#226192]/20 pt-12">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EF8557]">
                    Related Garment Styles
                  </span>
                  <h2 className="text-2xl font-bold uppercase text-[#226192] mt-1">
                    More From {p.brandName}
                  </h2>
                </div>
                <Link
                  to="/brands/$slug"
                  params={{ slug: p.brandId }}
                  className="text-xs font-bold uppercase tracking-wider text-[#226192] hover:text-[#EF8557] flex items-center gap-1"
                >
                  <span>View Brand Collection</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.slug} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Size Guide Modal */}
      <SizeGuideModal
        category={p.sizeChartCategory}
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
