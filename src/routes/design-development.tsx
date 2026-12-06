import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Palette, Scissors, Eye, RefreshCw, PenTool } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site";
import { images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/design-development")({
  head: () =>
    buildSeoHead({
      title: "Kidswear Design & Development | Muthu International Private Limited",
      description:
        "Explore Muthu International Private Limited's in-house kidswear design team: daily style development, CAD patterning, colour matching, and precision sampling.",
      path: "/design-development",
      ogTitle: "Kidswear Design & Development | Muthu International",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Design & Development", path: "/design-development" },
      ],
    }),
  component: DesignDevelopmentPage,
});

const seasonalPalettes = [
  {
    season: "Spring / Summer 2026",
    theme: "Sunlit Meadow & Coastal Breeze",
    colors: [
      { name: "Buttercup Yellow", hex: "#F6D86B", pantone: "13-0752 TCX" },
      { name: "Aegean Cerulean", hex: "#3B82F6", pantone: "16-4134 TCX" },
      { name: "Coral Blossom", hex: "#F87171", pantone: "15-1530 TCX" },
      { name: "Sage Sprout", hex: "#86EFAC", pantone: "14-6316 TCX" },
      { name: "Pure Cloud White", hex: "#F8FAFC", pantone: "11-0601 TCX" },
    ],
  },
  {
    season: "Autumn / Winter 2026",
    theme: "Woodland Hearth & Nordic Pine",
    colors: [
      { name: "Deep Spruce", hex: "#164E63", pantone: "19-4820 TCX" },
      { name: "Amber Ochre", hex: "#D97706", pantone: "16-1144 TCX" },
      { name: "Berry Mulled Wine", hex: "#9F1239", pantone: "19-1725 TCX" },
      { name: "Warm Cashmere Oat", hex: "#D4D4D8", pantone: "13-0002 TCX" },
      { name: "Midnight Indigo", hex: "#1E1B4B", pantone: "19-3921 TCX" },
    ],
  },
];

const designWorkflow = [
  {
    step: "01",
    phase: "Trend Analysis & Moodboarding",
    desc: "Our creative team monitors kidswear trends and seasonal buying shifts to curate thematic moodboards with silhouettes, color stories, and print aesthetics.",
    icon: Eye,
    deliverable: "Digital Moodboards & Color Direction",
  },
  {
    step: "02",
    phase: "CAD Silhouettes & Tech Pack Drafting",
    desc: "Daily sketching translates into detailed 2D/3D CAD garment flats with millimeter-accurate grade rules, seam callouts, stitch densities, and tension specs.",
    icon: PenTool,
    deliverable: "Comprehensive Tech Packs & Graded Specs",
  },
  {
    step: "03",
    phase: "Textile & Pantone Lab Dip Alignment",
    desc: "Yarn blends (100% combed cotton, French Terry, cotton-linen) are dyed to exact spectrophotometer Pantone coordinates and checked for colorfastness.",
    icon: Palette,
    deliverable: "Approved Lab Dips & Strike-offs",
  },
  {
    step: "04",
    phase: "Art Studio: Screen, Rotary & Embroidery",
    desc: "In-house graphic artists formulate non-toxic water-based prints, puff prints, and multi-head embroidery designs tested for child-skin comfort.",
    icon: Scissors,
    deliverable: "Print Strike-off & Embroidery Strike",
  },
  {
    step: "05",
    phase: "Pilot Prototype & Fit Validation",
    desc: "First physical prototypes are hand-assembled in our pilot sampling room, fitted on pediatric forms, and put through shrinkage and laundering tests.",
    icon: RefreshCw,
    deliverable: "Pre-Production Sample (PP Sample)",
  },
];

const studioCategories = [
  {
    title: "Infant & Toddler Ergonomics",
    description:
      "Anti-pinch zipper guards, expandable envelope necklines, nickel-free snap buttons, and flatlock irritation-free seams designed for sensitive developmental stages.",
    fabrics: "Interlock 180-220 GSM • Organic Combed Cotton",
  },
  {
    title: "Everyday Playwear & Co-ords",
    description:
      "High-recovery elastane rib collars, reinforced double-needle hems, non-roll waistbands, and breathable single jersey engineered for active play.",
    fabrics: "Single Jersey 160-200 GSM • Cotton/Lycra Blends",
  },
  {
    title: "Artisanal Nightwear & Loungewear",
    description:
      "Ultra-soft brushed cotton pajama sets, breathable knit sets, and cozy loungewear dyed with hypoallergenic AZO-free pigments.",
    fabrics: "Waffle Knit • Bio-washed Rib • Modal Cotton",
  },
  {
    title: "Seasonal Outerwear & Hoodies",
    description:
      "Pre-shrunk 3-thread French Terry, brushed fleece zip hoodies, and raglan sweatshirts with ribbed cuffs tailored for seasonal drops.",
    fabrics: "French Terry 260-320 GSM • Brushed Fleece",
  },
];

function DesignDevelopmentPage() {
  const [activeSeason, setActiveSeason] = useState(0);

  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="In-House Design Studio · Daily Development"
        title="Daily Sketches."
        accentTitle="Iconic Kidswear."
        text="Inside Muthu International's in-house design studio, creative illustration and technical precision merge. Our designers develop fresh kidswear styles every day—synchronizing trend forecasting directly with Tirupur production."
        image={images.pageDesign}
        imageAlt="Design Studio Artwork and Fabric Swatches at Muthu International"
        primaryAction={{ label: "Request Design Consultation", to: "/request-quote" }}
        secondaryAction={{ label: "Explore Collections", to: "/collections" }}
      />

      {/* Interactive Seasonal Palette Bar */}
      <section className="border-b border-[#226192]/15 bg-[#FFFFFF] py-16 sm:py-20">
        <div className="page-shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
                Seasonal Color Curation
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#226192] sm:text-4xl">
                Pantone® Color Forecasts for Kidswear
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#252525]/75">
                Curated color palettes developed specifically for children&apos;s fashion, balancing
                energetic warmth with soothing tones.
              </p>
            </div>
            <div className="flex gap-2">
              {seasonalPalettes.map((p, idx) => (
                <button
                  key={p.season}
                  type="button"
                  onClick={() => setActiveSeason(idx)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    activeSeason === idx
                      ? "bg-[#226192] text-[#FFFFFF] shadow-sm"
                      : "border border-[#226192]/25 bg-[#EAE6DE]/50 text-[#252525] hover:text-[#226192]"
                  }`}
                >
                  {p.season}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#226192]/20 bg-[#EAE6DE]/40 p-6 sm:p-8">
            {(() => {
              const currentSeason = seasonalPalettes[activeSeason] || seasonalPalettes[0]!;
              if (!currentSeason) return null;
              return (
                <>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-xs font-semibold text-[#EF8557] uppercase tracking-wider">
                        Color Direction
                      </span>
                      <h3 className="text-xl font-bold text-[#226192]">{currentSeason.theme}</h3>
                    </div>
                    <span className="text-xs font-mono text-[#252525]/70">
                      Lab-Tested Reactive Dye Formulations
                    </span>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
                    {currentSeason.colors.map((c) => (
                      <div
                        key={c.name}
                        className="rounded-xl border border-[#226192]/20 bg-[#FFFFFF] p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="h-28 w-full rounded-lg shadow-inner" style={{ backgroundColor: c.hex }} />
                        <div className="mt-3">
                          <strong className="block truncate text-xs font-bold text-[#226192]">
                            {c.name}
                          </strong>
                          <div className="mt-1 flex items-center justify-between text-[10px] text-[#252525]/70">
                            <span>{c.hex}</span>
                            <span className="font-mono">{c.pantone}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 5-Step Atelier Workflow */}
      <section className="bg-[#EAE6DE] py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Precision Process"
            title="From Initial Spark to Finished Fit Sample"
            text="How our design team brings creative intuition and industrial rigor together to deliver dependable kidswear lines."
          />

          <div className="mt-14 space-y-6">
            {designWorkflow.map((step) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.step}>
                  <div className="group rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-md lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
                    <div className="flex items-center gap-4 lg:col-span-4">
                      <span className="text-4xl font-extrabold text-[#EF8557]">{step.step}</span>
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EAE6DE] border border-[#226192]/20 text-[#226192] group-hover:bg-[#226192] group-hover:text-[#FFFFFF] transition-colors">
                        <Icon className="size-6" />
                      </div>
                      <h3 className="text-lg font-bold text-[#226192]">{step.phase}</h3>
                    </div>

                    <div className="mt-4 lg:col-span-5 lg:mt-0">
                      <p className="text-base leading-relaxed text-[#252525]/85">{step.desc}</p>
                    </div>

                    <div className="mt-4 border-t border-[#226192]/15 pt-4 lg:col-span-3 lg:mt-0 lg:border-t-0 lg:pt-0 lg:text-right">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#EF8557]">
                        Studio Output
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[#226192]">
                        {step.deliverable}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Ergonomics Matrix */}
      <section className="border-t border-[#226192]/15 bg-[#FFFFFF] py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Kidswear Anatomy"
            title="Tailored Engineering for Little Adventurers"
            text="Designing for children requires technical focus on skin sensitivity, growth grading, and active play."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {studioCategories.map((cat) => (
              <Reveal key={cat.title}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#226192]/20 bg-[#EAE6DE]/35 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#226192] hover:bg-[#FFFFFF] hover:shadow-md">
                  <div>
                    <span className="inline-block rounded-md bg-[#EF8557]/15 px-2.5 py-1 text-[11px] font-bold text-[#EF8557]">
                      Garment Engineering
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#226192]">{cat.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#252525]/80">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#226192]/15 pt-4">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#EF8557]">
                      Fabric Architecture
                    </span>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#226192]">
                      {cat.fabrics}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
