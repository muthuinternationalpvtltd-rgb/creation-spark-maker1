import { createFileRoute } from "@tanstack/react-router";
import { BrandCard, CTASection, PageHero, SectionHeading } from "@/components/site";
import { brandsList, images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/brands/")({
  head: () =>
    buildSeoHead({
      title:
        "Our 4 Kidswear Brands | Kids Korner, X-Zone, H&D Club & Boy Munna | Muthu International",
      description:
        "Discover Muthu International's four specialized kidswear brands: Kids Korner everyday cotton wear, X-Zone athleisure streetwear, H&D Club boutique occasion sets, and Boy Munna character-led clothing. All manufactured in Tirupur.",
      path: "/brands",
      ogTitle: "Our 4 Kidswear Brands | Muthu International Private Limited",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Brands", path: "/brands" },
      ],
    }),
  component: BrandsIndexPage,
});

function BrandsIndexPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Garment Brand Architecture"
        title="Four Distinct Brands."
        accentTitle="One Manufacturing House."
        text="United under the 25-year garment manufacturing heritage of Muthu International in Tirupur, our four proprietary labels serve everyday, athleisure, boutique, and character kidswear segments across India."
        image={images.editorial}
        imageAlt="Muthu International four kidswear brands editorial showcase"
        imagePosition="top"
        primaryAction={{ label: "Browse Full Catalogue", to: "/products" }}
        secondaryAction={{ label: "Wholesale & B2B Enquiries", to: "/wholesale" }}
      />

      {/* Brands Grid - 2-Column Large Showcase */}
      <section className="py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Proprietary Labels"
            title="Explore Our 4 Kidswear Brands"
            text="Each brand maintains its own design language, specialized silhouettes, and fabric engineering while sharing our unified Tirupur production and quality standards."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {brandsList.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Hierarchy Callout */}
      <section className="border-t border-[#226192]/20 bg-[#FFFFFF] py-16">
        <div className="page-shell">
          <div className="rounded-2xl border border-[#226192]/20 bg-[#EAE6DE]/40 p-8 sm:p-12 text-center shadow-sm">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
              Business Structure
            </span>
            <h2 className="mt-2 text-2xl font-bold uppercase text-[#226192] sm:text-3xl">
              Parent Manufacturing: Muthu International (Est. 2000)
            </h2>
            <div className="mt-6 flex flex-wrap justify-center items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#226192]">
              <span className="rounded-lg border border-[#226192] bg-[#226192] text-[#FFFFFF] px-3.5 py-2">
                1. Kids Korner (Flagship)
              </span>
              <span>✦</span>
              <span className="rounded-lg border border-[#226192]/30 bg-[#FFFFFF] px-3.5 py-2">
                2. X-Zone (Athleisure)
              </span>
              <span>✦</span>
              <span className="rounded-lg border border-[#226192]/30 bg-[#FFFFFF] px-3.5 py-2">
                3. H&amp;D Club (Boutique)
              </span>
              <span>✦</span>
              <span className="rounded-lg border border-[#226192]/30 bg-[#FFFFFF] px-3.5 py-2">
                4. Boy Munna (Character-Led)
              </span>
            </div>
            <p className="mt-6 mx-auto max-w-2xl text-base leading-relaxed text-[#252525]/85">
              All four proprietary labels are produced across our two integrated Tirupur factories,
              supporting bulk wholesale supply, regional retail distribution, and custom private-label
              programmes across India.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
