import { createFileRoute } from "@tanstack/react-router";
import { Filter } from "lucide-react";
import { CTASection, GalleryWithLightbox, PageHero, SectionHeading } from "@/components/site";
import { gallery, images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    buildSeoHead({
      title: "Manufacturing & Kidswear Gallery | Muthu International Private Limited",
      description:
        "Visual archive of Muthu International Private Limited: explore factory stitching lines, printing stations, embroidery detail, and finished kidswear styles in Tirupur, India.",
      path: "/gallery",
      ogTitle: "Inside Muthu International | Manufacturing Gallery",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Gallery", path: "/gallery" },
      ],
    }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Visual Portfolio"
        title="Kidswear, Design"
        accentTitle="& Manufacturing."
        text="A visual journey through our children's clothing collections, in-house design direction, and modern manufacturing facilities in Tirupur."
        image={images.pageGallery}
        imageAlt="Muthu International kidswear manufacturing and finished garment portfolio"
        primaryAction={{ label: "Get Manufacturing Quote", to: "/request-quote" }}
        secondaryAction={{ label: "Browse Product Catalogue", to: "/products" }}
        highlights={[
          {
            icon: <Filter className="size-4 text-[#EF8557]" />,
            label: "Click any photograph below to inspect full resolution",
          },
        ]}
      />

      {/* ═══ GALLERY GRID WITH LIGHTBOX ═══ */}
      <section className="bg-[#EAE6DE] py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Inside Muthu International"
            title="A look inside Muthu International."
            text="Click any visual across our manufacturing floors and garment lines for full-resolution inspection."
          />

          <GalleryWithLightbox items={gallery} />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
