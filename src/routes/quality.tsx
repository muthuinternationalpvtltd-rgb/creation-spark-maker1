import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  ShieldCheck,
  FileCheck,
  Scale,
  Scissors,
  Sparkles,
  Box,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site";
import { images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/quality")({
  head: () =>
    buildSeoHead({
      title: "Kidswear Quality Control & Compliance | Muthu International Private Limited",
      description:
        "Learn about Muthu International Private Limited's commitment to consistent kidswear quality, child-safe standards, and statutory compliance in Tirupur.",
      path: "/quality",
      ogTitle: "Quality in Every Garment | Muthu International Private Limited",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Quality", path: "/quality" },
      ],
    }),
  component: QualityPage,
});

const qualityStages = [
  {
    title: "Product Requirements",
    desc: "Understand the garment style, customer needs and intended use.",
    icon: Scale,
  },
  {
    title: "Design Coordination",
    desc: "Coordinate new styles from our in-house design team with manufacturing operations.",
    icon: FileCheck,
  },
  {
    title: "Production Planning",
    desc: "Organize manufacturing work across our two operational factories.",
    icon: Sparkles,
  },
  {
    title: "Modern Machinery",
    desc: "Use modern machinery to support the garment manufacturing process.",
    icon: Scissors,
  },
  {
    title: "Experienced Workforce",
    desc: "A team of over 100 employees supports manufacturing and business operations.",
    icon: ShieldCheck,
  },
  {
    title: "Quality Commitment",
    desc: "Coordinate design and manufacturing processes while working toward consistent product quality.",
    icon: Sparkles,
  },
  {
    title: "Applicable Requirements",
    desc: "Maintain applicable statutory and industry requirements relevant to business operations.",
    icon: FileCheck,
  },
  {
    title: "Customer Relationships",
    desc: "Build long-term relationships through quality, reliable business practices and cooperation.",
    icon: Box,
  },
];

function QualityPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Quality & Compliance · 8-Stage Verification"
        title="Quality In Every"
        accentTitle="Garment."
        text="We focus on consistent product quality, child-safe materials, and applicable statutory and industry standards across every stage of production."
        image={images.pageQuality}
        imageAlt="Quality control inspection at Muthu International"
        primaryAction={{ label: "Explore Manufacturing", to: "/manufacturing" }}
        secondaryAction={{ label: "Request Quality Dossier", to: "/request-quote" }}
      />

      {/* ═══ QUALITY PROCESS — NUMBERED GRID ═══ */}
      <section className="bg-[#EAE6DE] py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Quality Protocol"
            title="A quality-focused approach."
            text="Our manufacturing approach coordinates design and production processes and aims to meet customer requirements through dependable business practices."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {qualityStages.map((q, idx) => {
              const Icon = q.icon;
              return (
                <Reveal key={q.title}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#226192]/15 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-xl">
                    <span className="pointer-events-none absolute right-3 top-2 text-5xl font-extrabold leading-none text-[#226192]/[0.06]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex size-10 items-center justify-center rounded-xl border border-[#226192]/15 bg-[#EAE6DE] text-[#226192] transition-colors group-hover:bg-[#226192] group-hover:text-white">
                      <Icon className="size-4" />
                    </div>

                    <h3 className="mt-5 text-lg font-bold uppercase tracking-tight text-[#226192] group-hover:text-[#EF8557]">
                      {q.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#252525]/80">
                      {q.desc}
                    </p>

                    <div className="mt-4 h-0.5 w-8 bg-[#EF8557]/30 transition-all duration-300 group-hover:w-full group-hover:bg-[#EF8557]" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ COMMITMENT — VISUAL + SPLIT PANEL ═══ */}
      <section className="border-t border-[#226192]/15 bg-[#FFFFFF] py-20">
        <div className="page-shell">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#EAE6DE] shadow-md">
                <img
                  src={images.quality}
                  alt="Garment stitching and fabric inspection at Muthu International"
                  className="size-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#EF8557]">
                  Our Commitment
                </span>
                <h2 className="mt-3 text-2xl font-bold uppercase tracking-tight text-[#226192] sm:text-3xl">
                  Quality is part of every relationship
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#252525]/85">
                  We understand that quality, comfort and consistency matter in children&apos;s
                  clothing. Our team works to meet customer requirements and build lasting
                  relationships through reliable manufacturing practices.
                </p>
                <div className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-[#226192]">
                  {[
                    "Kidswear as our core specialization",
                    "0% AZO dyes · child-safe materials",
                    "In-house design and daily sampling",
                    "100% piece inspection before dispatch",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 font-semibold">
                      <Check className="size-4 shrink-0 text-[#EF8557]" />
                      <span>{item}</span>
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
