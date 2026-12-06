import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site";
import { collections, images } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/collections/")({
  head: () =>
    buildSeoHead({
      title: "Kidswear Collections | Muthu International Private Limited",
      description:
        "Explore Muthu International Private Limited's curated seasonal kidswear collections across Spring/Summer, Autumn/Winter, and New Developments.",
      path: "/collections",
      ogTitle: "Kidswear Collections | Muthu International Private Limited",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Collection", path: "/collections" },
      ],
    }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Seasonal Curations · Tirupur Design Studio"
        title="Curated Kidswear"
        accentTitle="Collections."
        text="Each seasonal capsule combines in-house graphic development, child-friendly silhouettes, and certified skin-safe combed cotton fabrics crafted in Tirupur."
        image={images.bloomCraft}
        imageAlt="Muthu International seasonal kidswear collection fabrics and craftsmanship"
        primaryAction={{ label: "Browse Full Catalogue", to: "/products" }}
        secondaryAction={{ label: "Get Manufacturing Quote", to: "/request-quote" }}
      />

      {/* Featured Collections Showcase */}
      <section className="py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Seasonal Lines"
            title="Designed for Joyful Movement"
            text="Explore the seasonal lines crafted by our in-house design studio, ready for wholesale distribution and private label manufacturing."
          />

          <div className="mt-14 space-y-12">
            {collections.map((col, index) => (
              <Reveal key={col.slug}>
                <div className="overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:grid lg:grid-cols-12 lg:items-center">
                  <div
                    className={`aspect-[16/10] overflow-hidden bg-[#EAE6DE] lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <img
                      src={col.image}
                      width={1400}
                      height={875}
                      alt={col.name}
                      className="size-full object-cover"
                    />
                  </div>

                  <div
                    className={`p-8 sm:p-12 lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
                      {col.season} · Collection Capsule
                    </span>
                    <h2 className="mt-2 text-3xl font-bold uppercase text-[#226192]">{col.name}</h2>
                    <p className="mt-4 text-base leading-relaxed text-[#252525]/85">
                      {col.description}
                    </p>

                    <div className="mt-6 border-t border-[#226192]/15 pt-5">
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#226192]">
                        Collection Highlight:
                      </span>
                      <p className="mt-2 text-sm font-medium text-[#252525]/85 flex items-center gap-2">
                        <span className="size-2 shrink-0 rounded-full bg-[#EF8557]" />
                        <span>{col.highlight}</span>
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Button
                        asChild
                        className="rounded-lg border border-[#226192] bg-[#226192] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#EF8557] hover:border-[#EF8557] transition-all duration-300"
                      >
                        <Link
                          to="/collections/$slug"
                          params={{ slug: col.slug }}
                          className="flex items-center gap-2"
                        >
                          <span>View Collection</span>
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="rounded-lg border-[#226192]/30 text-xs font-bold uppercase tracking-wider text-[#226192] hover:border-[#EF8557] hover:text-[#EF8557] transition-all duration-300"
                      >
                        <Link to="/request-quote">Get Quote</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Atelier Innovation Callout */}
      <section className="border-t border-[#226192]/15 bg-[#FFFFFF] py-16">
        <div className="page-shell">
          <div className="rounded-2xl border border-[#226192]/20 bg-[#EAE6DE]/40 p-8 shadow-sm sm:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
                  Custom Manufacturing
                </span>
                <h3 className="mt-2 text-2xl font-bold uppercase text-[#226192] sm:text-3xl">
                  Custom Collection Development for Your Brand
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#252525]/85">
                  Looking for exclusive silhouettes or custom private-label collections? Our design
                  studio develops bespoke kidswear ranges matched to your brand specifications and
                  volume requirements.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg border border-[#226192] bg-[#226192] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#EF8557] hover:border-[#EF8557] transition-all duration-300"
                >
                  <Link to="/oem-private-label">Explore OEM Capabilities</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
