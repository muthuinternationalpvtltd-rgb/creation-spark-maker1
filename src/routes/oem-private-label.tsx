import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, PackageCheck, Layers, Tag, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/site";
import { images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/oem-private-label")({
  head: () =>
    buildSeoHead({
      title: "OEM & Private Label Kidswear Expertise | Muthu International Private Limited",
      description:
        "Discover Muthu International Private Limited's private label and OEM kidswear manufacturing expertise: custom branding, trims, sampling, and production in Tirupur, India.",
      path: "/oem-private-label",
      ogTitle: "OEM & Private Label Kidswear Expertise | Muthu International",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Expertise", path: "/oem-private-label" },
      ],
    }),
  component: OemPrivateLabelPage,
});

const oemCapabilities = [
  {
    title: "Bespoke Brand Identity Trims",
    icon: Tag,
    desc: "Complete personalization: high-definition woven damask labels, soft tagless heat-transfers, embossed hangtags, and barcoded inventory swing tickets.",
    points: [
      "Damask woven & satin neck labels",
      "Tagless irritation-free heat seals",
      "FSC-certified embossed hangtags",
    ],
  },
  {
    title: "Custom Hardware & Fasteners",
    icon: Scissors,
    desc: "Baby-safe custom hardware engraved with your brand monogram: nickel-free snap buttons, anti-pinch zippers, and dyed-to-match drawcords.",
    points: [
      "Nickel-free child-safe snaps",
      "Monogrammed zipper pullers",
      "OEKO-TEX compliant elastane trims",
    ],
  },
  {
    title: "Retail-Ready Packaging & Kitting",
    icon: PackageCheck,
    desc: "From individual polybags to branded gift packs, master carton barcoding, and retail-ready assortment packing.",
    points: [
      "Assorted size-ratio master cartons",
      "Custom folding & hanger-packing",
      "Barcode & SKU sticker labelling",
    ],
  },
  {
    title: "Tech Pack Engineering & Sampling",
    icon: Layers,
    desc: "Send us your tech pack or reference sample. Our master patternmakers generate graded CAD patterns and deliver physical pilot samples within 7 business days.",
    points: [
      "7-day rapid prototype turnaround",
      "Pediatric ergonomic fit testing",
      "Pre-production lab dip approval",
    ],
  },
];

const serviceComparison = [
  {
    feature: "Minimum Order Quantity (MOQ)",
    whiteLabel: "250 pcs / color / style",
    customOem: "500 pcs / color / style",
  },
  {
    feature: "Pattern & Silhouette",
    whiteLabel: "Proven Muthu Atelier Silhouettes",
    customOem: "100% Bespoke Tech Pack Patterns",
  },
  {
    feature: "Branded Neck Labels & Tags",
    whiteLabel: "Included (Custom tags on stock bodies)",
    customOem: "Included (Full custom hardware + tags)",
  },
  {
    feature: "Fabric Blends & Custom Dyes",
    whiteLabel: "Standard Premium In-Stock Pantones",
    customOem: "Bespoke Yarn Blends & Spectro Dyeing",
  },
  {
    feature: "Sample Turnaround",
    whiteLabel: "3-5 Business Days",
    customOem: "7-10 Business Days",
  },
  {
    feature: "Bulk Production SLA",
    whiteLabel: "14-21 Days",
    customOem: "25-35 Days",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Tech Pack & Specification Review",
    desc: "Detailed review of specs, measurements, fabric selections, and target price points.",
  },
  {
    step: "02",
    title: "Proto Sampling & Lab Dips",
    desc: "Precision pilot sample stitched and spectrophotometer-calibrated color lab dips sent for physical sign-off.",
  },
  {
    step: "03",
    title: "Fit Validation & PP Approval",
    desc: "Wear testing on live pediatric fit models, shrinkage tests, and official pre-production approval.",
  },
  {
    step: "04",
    title: "Bulk Fabric Knitting & Dyeing",
    desc: "Yarn spun and knitted under automated tension controls, followed by non-toxic dyeing.",
  },
  {
    step: "05",
    title: "Precision Sewing & Assembly",
    desc: "Modern Juki sewing lines with in-line needle inspection and seam integrity monitoring.",
  },
  {
    step: "06",
    title: "Custom Trims & Retail Packaging",
    desc: "Attachment of your custom woven labels, hangtags, barcodes, and protective retail kitting.",
  },
  {
    step: "07",
    title: "Final AQL 1.5 & Logistics Dispatch",
    desc: "Final inspection before dispatch to domestic distribution hubs or export ports.",
  },
];

function OemPrivateLabelPage() {
  return (
    <div className="bg-[#EAE6DE] text-[#252525]">
      <PageHero
        eyebrow="Our Manufacturing Expertise · Private Label & OEM"
        title="Your Brand."
        accentTitle="Our Precision."
        text="Over 25 years in the garment industry, supported by an in-house design team, two modern operational factories, and a dedicated warehouse. From custom woven labels to bulk OEM production, we support kidswear brands across India."
        image={images.detail}
        imageAlt="Garment trim, embroidery, and label craftsmanship at Muthu International"
        primaryAction={{ label: "Request Private Label Quote", to: "/request-quote" }}
        secondaryAction={{ label: "View Finished Products", to: "/gallery" }}
      />

      {/* ═══ 4 CORE CAPABILITY PILLARS ═══ */}
      <section className="py-20 sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="What We Bring Together"
            title="Design, Manufacturing & Supply"
            text="Our team and facilities support an evolving product range and the needs of retailers and private labels."
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {oemCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-md">
                    <div>
                      <div className="flex size-12 items-center justify-center rounded-xl bg-[#226192] text-[#FFFFFF]">
                        <Icon className="size-6" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold uppercase tracking-tight text-[#226192]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#252525]/80">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#226192]/15 pt-4">
                      <ul className="space-y-2 text-sm text-[#252525]/85">
                        {item.points.map((p) => (
                          <li key={p} className="flex items-center gap-2">
                            <Check className="size-3.5 text-[#EF8557] shrink-0" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ VISUAL PRODUCTION HIGHLIGHT BAND ═══ */}
      <section className="border-t border-[#226192]/20 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="page-shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center mb-16">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#EAE6DE] shadow-md">
                <img
                  src={images.factory}
                  alt="Muthu International Tirupur production line"
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
                Two Integrated Tirupur Factories
              </span>
              <h2 className="mt-3 text-3xl font-bold uppercase text-[#226192]">
                End-to-End OEM Garment Execution
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#252525]/85">
                From yarn sourcing and fabric bio-polishing to multi-head embroidery, screen
                printing, and export-grade AQL 1.5 inspection, every step runs under one roof in
                Tirupur.
              </p>
              <div className="mt-6">
                <Link
                  to="/manufacturing"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#226192] bg-[#226192] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#EF8557] hover:border-[#EF8557] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Manufacturing Facilities</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          <SectionHeading
            eyebrow="Flexible Partnership Models"
            title="Choose Your Production Path"
            text="Whether you need fast-to-market curated blanks or 100% bespoke tech pack patternmaking."
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#226192]/25 bg-[#F7F3EB] shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#226192]/20 bg-[#226192] text-[#FFFFFF]">
                    <th className="p-5 text-base font-bold uppercase tracking-wider">
                      Production Parameter
                    </th>
                    <th className="p-5 text-base font-bold uppercase tracking-wider text-[#EAE6DE]">
                      Curated White Label
                    </th>
                    <th className="p-5 text-base font-bold uppercase tracking-wider text-[#EF8557]">
                      Full Bespoke OEM
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#226192]/15 text-xs sm:text-sm">
                  {serviceComparison.map((row) => (
                    <tr key={row.feature} className="transition-colors hover:bg-[#FFFFFF]">
                      <td className="p-5 font-bold text-[#226192]">{row.feature}</td>
                      <td className="p-5 text-[#252525]/80">{row.whiteLabel}</td>
                      <td className="p-5 font-semibold text-[#EF8557]">{row.customOem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 7-STEP BUYER WORKFLOW ═══ */}
      <section className="bg-[#226192] py-20 text-[#FFFFFF] sm:py-28">
        <div className="page-shell">
          <SectionHeading
            eyebrow="The Buyer Workflow"
            title="From Design Tech Pack to Retail Shelves"
            text="Organized, milestone-driven production tracking at every step."
            light
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((s, index) => (
              <Reveal
                key={s.step}
                className={index === workflowSteps.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:bg-[#FFFFFF]/15">
                  <div>
                    <span className="text-2xl font-extrabold text-[#EF8557]">{s.step}</span>
                    <h4 className="mt-3 text-lg font-bold text-[#FFFFFF]">{s.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/85">{s.desc}</p>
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
