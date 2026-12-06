import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTASection, PageHero, ProductCard, Reveal, SectionHeading } from "@/components/site";
import { collections, products } from "@/lib/content";
import { buildSeoHead, buildCollectionPageJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = collections.find((c) => c.slug === params.slug);
    if (!collection) throw notFound();
    return collection;
  },
  head: ({ loaderData, params }) =>
    buildSeoHead({
      title: loaderData
        ? `${loaderData.name} Collection | Muthu International Private Limited`
        : "Collection Not Found | Muthu International Private Limited",
      description:
        loaderData?.description ??
        "Explore seasonal kidswear collections manufactured by Muthu International Private Limited.",
      path: `/collections/${loaderData?.slug ?? params.slug}`,
      ogTitle: loaderData
        ? `${loaderData.name} | Muthu International Private Limited`
        : "Muthu International Collection",
      ogDescription: loaderData?.highlight ?? "Kidswear collection development.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Collection", path: "/collections" },
        ...(loaderData ? [{ name: loaderData.name, path: `/collections/${loaderData.slug}` }] : []),
      ],
      ...(loaderData
        ? {
            extraJsonLd: [
              buildCollectionPageJsonLd(
                loaderData,
                products.filter((p) => p.collectionSlug === loaderData.slug),
              ),
            ],
          }
        : {}),
    }),
  component: CollectionDetailPage,
});

function CollectionDetailPage() {
  const collection = Route.useLoaderData();
  const collectionProducts = products.filter((p) => p.collectionSlug === collection.slug);

  return (
    <div className="collection-detail-page bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow={collection.season}
        title={collection.name}
        text={collection.description}
        image={collection.image}
        imageAlt={collection.name}
        backLink={{ to: "/collections", label: "All Collections" }}
        primaryAction={{ label: "Get Manufacturing Quote", to: "/request-quote" }}
        secondaryAction={{ label: "Browse Full Catalogue", to: "/products" }}
      />

      {/* Collection Focus & Highlights */}
      <section className="bg-[#EAE6DE] py-16 sm:py-24">
        <div className="page-shell">
          <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-8 shadow-sm sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="label-track mb-3 text-[#EF8557]">Collection Overview</p>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-[#226192] sm:text-3xl">
                  Collection Highlights
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#252525]/85">
                  {collection.highlight}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/request-quote"
                    className="rounded-lg inline-flex items-center gap-2 border border-[#226192] bg-[#226192] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:bg-[#EF8557] hover:border-[#EF8557]"
                  >
                    <span>Get Quote for This Range</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="rounded-lg inline-flex items-center gap-2 border border-[#226192]/30 bg-[#FFFFFF] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#226192] transition-all duration-300 hover:border-[#EF8557] hover:text-[#EF8557]"
                  >
                    <span>Contact Our Team</span>
                  </Link>
                </div>
              </div>
              <div className="space-y-3 border-t border-[#226192]/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#226192]">
                  In This Collection:
                </p>
                {collection.details.map((d) => (
                  <div key={d} className="flex items-start gap-2.5 text-sm text-[#252525]/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#EF8557]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products in this Collection */}
      <section className="border-t border-[#226192]/15 bg-[#EAE6DE] py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Curated Styles"
            title={`Styles in ${collection.name}`}
            text="Explore children's clothing styles from our evolving kidswear range."
          />

          {collectionProducts.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {collectionProducts.map((p) => (
                <Reveal key={p.slug}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-12 text-center text-[#252525]/80 shadow-sm">
              <p className="text-sm">
                Additional styles for {collection.name} are currently in development.
              </p>
              <Link
                to="/products"
                className="mt-6 rounded-lg inline-flex border border-[#226192] bg-[#226192] px-6 py-2.5 text-xs font-bold uppercase text-[#FFFFFF] hover:bg-[#EF8557] transition-all duration-300"
              >
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
