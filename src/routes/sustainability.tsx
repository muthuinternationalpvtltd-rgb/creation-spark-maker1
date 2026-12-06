import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Leaf, Recycle, Droplets, ShieldCheck, Sun, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site";
import { images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/sustainability")({
  head: () =>
    buildSeoHead({
      title: "Sustainable & Ethical Kidswear Manufacturing | Muthu International Private Limited",
      description:
        "Explore Muthu International Private Limited's commitment to responsible kidswear manufacturing: combed cotton, AZO-free dyes, and child-safe production practices.",
      path: "/sustainability",
      ogTitle: "Sustainable Kidswear Manufacturing | Muthu International",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Sustainability", path: "/sustainability" },
      ],
    }),
  component: SustainabilityPage,
});

const ecoPillars = [
  {
    icon: Leaf,
    title: "Pure Combed Cotton Fibers",
    subtitle: "Responsible Sourcing",
    desc: "We prioritize long-staple combed cotton yarns yielding softer, breathable garments suitable for sensitive baby and children's skin.",
    metrics: "100% Natural Cotton Options",
  },
  {
    icon: Droplets,
    title: "Zero Liquid Discharge (ZLD)",
    subtitle: "Closed-Loop Water Recycling",
    desc: "Our dyeing partner ecosystem utilizes effluent treatment plants (ETP) and multi-stage water reclamation for responsible textile processing.",
    metrics: "Closed-Loop Water Treatment",
  },
  {
    icon: ShieldCheck,
    title: "Hypoallergenic Dyes",
    subtitle: "AZO-Free & Skin Safe",
    desc: "Every dye formulation is selected to be free of AZO compounds and harsh chemicals, prioritizing comfort and child safety.",
    metrics: "0% AZO Dyes",
  },
  {
    icon: Sun,
    title: "Energy Conservation",
    subtitle: "Efficient Factory Equipment",
    desc: "Our production units use energy-efficient servo-driven sewing equipment to minimize operational energy demand per garment.",
    metrics: "Modern Servo Machinery",
  },
  {
    icon: Heart,
    title: "Ethical Workplace Standards",
    subtitle: "100+ Team Members",
    desc: "We uphold fair wages, safe ventilated production floors, and zero child labor across our Tirupur operations.",
    metrics: "100% Ethical Workplace",
  },
  {
    icon: Recycle,
    title: "Efficient Pattern Nesting",
    subtitle: "Fabric Waste Reduction",
    desc: "Computerized pattern nesting maximizes fabric yield while sorting cotton cutting waste for industrial recycling streams.",
    metrics: "Responsible Cut-Waste Stream",
  },
];

const babySafetyChecks = [
  "Nickel-free, anti-corrosion snaps to prevent contact dermatitis",
  "Reinforced button and trim attachment tested for child safety",
  "Soft-touch neck labels replacing scratchy woven neck tags",
  "AZO-free, non-phthalate water-based prints",
  "Smooth flatlock and overlock seam finishes for delicate skin",
  "Pre-washed bio-finished fabric rolls reducing post-wash shrinkage",
];

function SustainabilityPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Conscious Stewardship · Tirupur"
        title="Gentle on Skin."
        accentTitle="Responsible Craft."
        text="Children deserve clothes crafted with care. At Muthu International, responsible production spans every meter of fabric—from combed cotton yarns to AZO-free dyes and ethical workplace standards."
        image={images.bloomCraft}
        imageAlt="Natural combed cotton fabric craftsmanship at Muthu International"
        primaryAction={{ label: "Get Quote", to: "/request-quote" }}
        secondaryAction={{ label: "Review Safety Standards", to: "/quality" }}
      />

      {/* 6 Core Stewardship Pillars */}
      <section className="py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Our Commitment in Action"
            title="Six Pillars of Responsible Production"
            text="How every garment is woven and finished with consideration for children's comfort, our team, and our environment."
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {ecoPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-md">
                    <div>
                      <div className="flex size-12 items-center justify-center rounded-xl bg-[#226192] text-[#FFFFFF]">
                        <Icon className="size-6" />
                      </div>
                      <span className="mt-6 block text-[11px] font-bold uppercase tracking-wider text-[#EF8557]">
                        {pillar.subtitle}
                      </span>
                      <h3 className="mt-1 text-xl font-bold text-[#226192]">{pillar.title}</h3>
                      <p className="mt-3 text-base leading-relaxed text-[#252525]/85">
                        {pillar.desc}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#226192]/15 pt-4">
                      <span className="inline-block rounded-lg bg-[#EAE6DE]/70 px-3 py-1 font-mono text-xs font-bold text-[#226192]">
                        {pillar.metrics}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Child Skin Safety Section */}
      <section className="border-y border-[#226192]/15 bg-[#FFFFFF] py-20 sm:py-28">
        <div className="page-shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#226192]/25 shadow-xl">
                  <img
                    src={images.quality}
                    width={1200}
                    height={900}
                    alt="Child-safe garment finishing and inspection at Muthu International"
                    className="size-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
                  Child Safety Protocol
                </span>
                <h2 className="mt-2 text-3xl font-bold text-[#226192] sm:text-4xl">
                  Built for Sensitive Young Skin
                </h2>
                <p className="mt-4 text-base text-[#252525]/80">
                  Infants and children require softer fabrics and safer hardware. Every garment line
                  follows strict mechanical and dye-safety checklists.
                </p>

                <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                  {babySafetyChecks.map((check) => (
                    <div
                      key={check}
                      className="flex items-start gap-3 rounded-xl border border-[#226192]/15 bg-[#EAE6DE]/40 p-3.5 transition-colors hover:bg-[#EAE6DE]/70"
                    >
                      <div className="flex size-5 shrink-0 items-center justify-center rounded-md bg-[#226192] text-[#FFFFFF]">
                        <Check className="size-3" />
                      </div>
                      <span className="text-sm font-medium text-[#252525] leading-relaxed">
                        {check}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
