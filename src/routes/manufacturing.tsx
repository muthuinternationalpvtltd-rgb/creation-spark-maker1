import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CTASection, PageHero, Reveal, ScrollMedia, SectionHeading } from "@/components/site";
import { images, manufacturingStages } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/manufacturing")({
  head: () =>
    buildSeoHead({
      title: "Kidswear Manufacturing Infrastructure | Muthu International Private Limited",
      description:
        "Learn about Muthu International Private Limited's Tirupur kidswear manufacturing infrastructure: two operational factories, modern machinery, a dedicated warehouse, and 100+ employees.",
      path: "/manufacturing",
      ogTitle: "Kidswear Manufacturing Infrastructure | Muthu International",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Manufacturing", path: "/manufacturing" },
      ],
    }),
  component: ManufacturingPage,
});

function ManufacturingPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Tirupur Mill Hub · Established 2000"
        title="Built on Experience."
        accentTitle="Modern Facilities."
        text="Since 2000, our two operational factories, modern high-speed machinery, and dedicated workforce of over 100 people have powered our organized kidswear manufacturing operations in Tirupur."
        image={images.pageManufacturing}
        imageAlt="Muthu International modern manufacturing facility in Tirupur"
        primaryAction={{ label: "Explore Quality Standards", to: "/quality" }}
        secondaryAction={{ label: "Get Manufacturing Quote", to: "/request-quote" }}
      />

      {/* ═══ 9 STAGES — LARGE BALANCED ALTERNATING CARDS ═══ */}
      <section className="bg-[#EAE6DE] py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Our Manufacturing Approach"
            title="Design, people and production working together."
            text="Our in-house design team, manufacturing facilities and warehouse support a varied kidswear range and nationwide supply operations."
          />

          <div className="mt-16 space-y-12">
            {manufacturingStages.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal key={stage.number}>
                  <div className="group relative grid items-center gap-8 overflow-hidden rounded-2xl border border-[#226192]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:grid-cols-12">
                    <div
                      className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}
                    >
                      <ScrollMedia className="aspect-[16/10] bg-[#EAE6DE]">
                        <img
                          src={stage.image}
                          loading="lazy"
                          width={1200}
                          height={750}
                          className="size-full object-cover"
                          alt={stage.title}
                        />
                      </ScrollMedia>
                    </div>

                    <div
                      className={`p-8 sm:p-10 lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#EF8557] font-mono text-sm font-bold text-white">
                          {stage.number}
                        </span>
                        <h3 className="text-2xl font-bold uppercase tracking-tight text-[#226192] sm:text-3xl">
                          {stage.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-base font-semibold text-[#226192]/80">
                        {stage.shortDesc}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[#252525]/85">
                        {stage.fullDesc}
                      </p>

                      <div className="mt-6 border-t border-[#226192]/10 pt-4">
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {stage.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-center gap-2 text-sm text-[#252525]/80"
                            >
                              <Check className="size-4 shrink-0 text-[#EF8557]" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ INFRASTRUCTURE HIGHLIGHT — 3 COLUMN BAND ═══ */}
      <section className="border-t border-[#226192]/15 bg-[#226192] py-20 text-white">
        <div className="page-shell">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  title: "Two operational factories",
                  desc: "Our two factories in Tirupur are equipped with modern machinery to support high-volume garment manufacturing processes.",
                  accent: "border-l-4 border-l-[#EF8557]",
                },
                {
                  title: "In-house design team",
                  desc: "Our dedicated design studio develops fresh kidswear styles every day, keeping our collections aligned with market demand.",
                  accent: "border-l-4 border-l-white/40",
                },
                {
                  title: "Warehouse and supply",
                  desc: "Our dedicated warehouse supports organized storage, carton kitting, and dispatch operations for partners across India.",
                  accent: "border-l-4 border-l-[#EF8557]",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`group rounded-2xl bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 ${item.accent}`}
                >
                  <h4 className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#EF8557]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-base leading-relaxed text-white/85">{item.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
