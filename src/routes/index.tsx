import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ClipboardList,
  Factory,
  Compass,
} from "lucide-react";
import { useState } from "react";
import { CorporateMarquee } from "@/components/site";
import { images } from "@/lib/content";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildSeoHead({
      title:
        "Muthu International Private Limited | Kids Korner, X-Zone, H&D Club & Boy Munna Kidswear Manufacturer",
      description:
        "Muthu International Private Limited is a Tirupur-based kidswear manufacturer since 2000, producing four brands: Kids Korner, X-Zone, H&D Club, and Boy Munna. Bio-washed combed cotton children's clothing for retail and wholesale partners across India.",
      path: "/",
      ogTitle: "Muthu International Private Limited | 4 Kidswear Brands from Tirupur",
      ogDescription:
        "Four specialized kidswear brands — Kids Korner everyday wear, X-Zone athleisure, H&D Club boutique, and Boy Munna character clothing — backed by in-house design and two manufacturing facilities in Tirupur since 2000.",
      ogType: "website",
    }),
  component: HomePage,
});

// Coordinate Lookbook Top Options
const topOptions = [
  {
    id: "crew",
    name: "Bio-Wash Crew Tee",
    label: "Kids Korner",
    gsm: "180 GSM",
    image: images.boysTee,
    desc: "180 GSM Combed Cotton",
  },
  {
    id: "mandarin",
    name: "Linen Mandarin Shirt",
    label: "H&D Club",
    gsm: "160 GSM",
    image: images.detail,
    desc: "100% Breathable Flax & Cotton",
  },
  {
    id: "camp",
    name: "Velocity Skater Tee",
    label: "X-Zone",
    gsm: "220 GSM",
    image: images.editorial,
    desc: "Heavyweight 220 GSM Drop-Shoulder",
  },
];

// Coordinate Lookbook Bottom Options
const bottomOptions = [
  {
    id: "chino",
    name: "Linen Chino Shorts",
    spec: "Comfort Waist",
    image: images.printedSet,
    desc: "Elasticated Comfort Waist",
  },
  {
    id: "jogger",
    name: "French Terry Jogger",
    spec: "260 GSM Terry",
    image: images.girlsTee,
    desc: "Reinforced Abrasion Seams",
  },
  {
    id: "munna-short",
    name: "Munna Safari Cargo",
    spec: "Utility Twill",
    image: images.hero,
    desc: "Reinforced Utility Pockets",
  },
];

export function HomePage() {
  const [selectedTopId, setSelectedTopId] = useState<string>("crew");
  const [selectedBottomId, setSelectedBottomId] = useState<string>("chino");
  const [lookbookSize, setLookbookSize] = useState<string>("4-5Y");

  const selectedTop = (topOptions.find((t) => t.id === selectedTopId) || topOptions[0])!;
  const selectedBottom = (bottomOptions.find((b) => b.id === selectedBottomId) ||
    bottomOptions[0])!;

  return (
    <div className="w-full bg-[#EAE6DE] text-[#252525]">
      {/* ══════════════════════════════════════════════════════════════════
          1. CINEMATIC FULL-WIDTH HERO
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[600px] lg:min-h-[720px] bg-[#164468] text-white overflow-hidden flex items-center border-b border-[#D8D2C5]">
        <div className="absolute inset-0 z-0">
          <img
            src={images.bloomHero}
            alt="Muthu International kidswear fashion campaign – Kids Korner, X-Zone, H&D Club, Boy Munna collections from Tirupur"
            className="hero-media-anim w-full h-full object-cover object-center brightness-[0.78] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d2a41]/90 via-[#0d2a41]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a41]/85 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-28">
          <div className="hero-copy max-w-2xl sm:max-w-3xl flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="size-3 rounded-sm bg-[#EF8557]" />
              <span className="text-xs uppercase tracking-widest text-[#cfe5ff] font-bold">
                Kidswear Garment Manufacturer · Tirupur Since 2000
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl text-white font-bold leading-[1.08] tracking-tight mb-4">
              Little Steps. <br />
              <span className="font-semibold text-[#EF8557] underline decoration-2 underline-offset-8">
                Grand Journeys.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-slate-200 max-w-xl mb-8 leading-relaxed">
              Four Specialized Kidswear Brands. One Master Manufacturing House. Crafted in Tirupur
              from 100% bio-washed combed cotton, skin-safe certified dyes, and precision tailoring.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                to="/request-quote"
                className="rounded-lg px-7 py-3.5 bg-[#EF8557] hover:bg-[#d97346] text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5 shadow-md flex items-center gap-2 border border-orange-400/30"
              >
                <span>Get Manufacturing Quote</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/products"
                className="rounded-lg px-6 py-3.5 bg-white/10 backdrop-blur-sm border-2 border-white/80 hover:bg-white hover:text-[#252525] text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-1.5"
              >
                <span>View Product Catalogue</span>
                <ArrowRight className="size-4 text-[#EF8557]" />
              </Link>
            </div>

            {/* Heritage Spec Strip */}
            <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-[#EF8557]" />
                100% Bio-Washed Combed Cotton
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-[#EF8557]" />
                AZO-Free Skin-Safe Dyes
              </span>
              <span className="flex items-center gap-1.5">
                <Factory className="size-4 text-[#EF8557]" />
                2 Integrated Tirupur Factories
              </span>
            </div>
          </div>
        </div>
      </section>

      <CorporateMarquee />

      {/* ══════════════════════════════════════════════════════════════════
          2. ASYMMETRIC 4-BRAND PORTFOLIO SHOWCASE
      ══════════════════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#EAE6DE] py-16 sm:py-24 border-b border-[#D8D2C5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-4 border-b border-[#D8D2C5]">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#EF8557] block mb-1">
                Proprietary Brand Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#226192] font-bold">
                Curated For Every Milestone of Childhood
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#252525]/80 max-w-md leading-relaxed">
              Muthu International houses 4 specialized in-house brands, each engineered with bespoke
              fabric weights, distinct tailoring, and consistent quality control.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-stretch">
            {/* FEATURE 1: KIDS KORNER (Large 7-Column Showcase) */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D8D2C5] p-6 sm:p-8 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D2C5] pb-4 mb-6">
                  <div>
                    <span className="rounded-md text-[10px] font-bold uppercase tracking-widest text-[#226192] bg-[#F7F3EB] px-2.5 py-1 border border-[#D8D2C5]">
                      Flagship Brand · Est. 2000
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#226192] mt-2">
                      Kids Korner
                    </h3>
                  </div>
                  <span className="text-sm font-medium text-[#252525]/70">
                    &ldquo;Little Steps. Big Dreams.&rdquo;
                  </span>
                </div>

                {/* Clean Large Lifestyle Photo */}
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#F7F3EB] mb-6 border border-[#D8D2C5]">
                  <img
                    src={images.editorial}
                    alt="Kids Korner everyday cotton kidswear lifestyle – flagship brand by Muthu International"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <p className="text-base text-[#252525]/85 leading-relaxed mb-4">
                  <strong className="font-semibold text-[#226192]">
                    180 GSM Bio-Wash Combed Cotton.
                  </strong>{" "}
                  Soft pastel cottons, breathable everyday silhouettes, and play-proof co-ordinate
                  sets tailored for boys and girls ages 2 to 14.
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#D8D2C5] flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/brands/$slug"
                  params={{ slug: "kids-korner" }}
                  className="inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#226192] hover:text-[#EF8557] transition-colors"
                >
                  <span>Explore Kids Korner Collection</span>
                  <ArrowRight className="size-4" />
                </Link>
                <span className="text-xs font-semibold text-[#252525]/65">
                  Ages 2–14Y · Everyday Cotton
                </span>
              </div>
            </div>

            {/* FEATURE 2: STACKED 5-COLUMN SHOWCASE (X-Zone + H&D Club) */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
              {/* TOP CARD: X-ZONE */}
              <div className="rounded-2xl bg-white border border-[#D8D2C5] p-6 shadow-sm flex flex-col justify-between flex-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#EF8557]">
                        Athletic Streetwear
                      </span>
                      <h4 className="text-xl font-bold text-[#226192]">X-Zone</h4>
                    </div>
                    <span className="text-[11px] font-semibold text-[#252525]/70 uppercase">
                      Ages 6–16Y
                    </span>
                  </div>

                  <div className="aspect-[16/9] rounded-xl bg-[#F7F3EB] overflow-hidden border border-[#D8D2C5] mb-4">
                    <img
                      src={images.factory}
                      alt="X-Zone youth athleisure streetwear – athletic kidswear by Muthu International"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="text-sm font-semibold text-[#EF8557] mb-1">
                    &ldquo;Move Bold. Dress Different.&rdquo;
                  </p>
                  <p className="text-sm text-[#252525]/80 leading-relaxed">
                    Heavy-duty French terry joggers, oversized graphic tees, and active sport polos
                    built for everyday movement.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D8D2C5] flex items-center justify-between">
                  <Link
                    to="/brands/$slug"
                    params={{ slug: "x-zone" }}
                    className="text-xs font-bold uppercase tracking-wider text-[#226192] hover:text-[#EF8557] flex items-center gap-1"
                  >
                    <span>View X-Zone Collection</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                  <span className="text-[11px] font-medium text-[#252525]/60">French Terry</span>
                </div>
              </div>

              {/* BOTTOM CARD: H&D CLUB */}
              <div className="rounded-2xl bg-white border border-[#D8D2C5] p-6 shadow-sm flex flex-col justify-between flex-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#EF8557]">
                        Boutique Occasion
                      </span>
                      <h4 className="text-xl font-bold text-[#226192]">H&amp;D Club</h4>
                    </div>
                    <span className="text-[11px] font-semibold text-[#252525]/70 uppercase">
                      Ages 4–14Y
                    </span>
                  </div>

                  <div className="aspect-[16/9] rounded-xl bg-[#F7F3EB] overflow-hidden border border-[#D8D2C5] mb-4">
                    <img
                      src={images.detail}
                      alt="H&D Club boutique occasion kidswear – artisanal tailoring by Muthu International"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="text-sm font-semibold text-[#226192] mb-1">
                    &ldquo;Everyday Wear. Elevated.&rdquo;
                  </p>
                  <p className="text-sm text-[#252525]/80 leading-relaxed">
                    Crisp cotton-linen shirts, textured overshirts, and botanical occasion wear with
                    refined detailing.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D8D2C5] flex items-center justify-between">
                  <Link
                    to="/brands/$slug"
                    params={{ slug: "hd-club" }}
                    className="text-xs font-bold uppercase tracking-wider text-[#226192] hover:text-[#EF8557] flex items-center gap-1"
                  >
                    <span>View H&amp;D Club Collection</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                  <span className="text-[11px] font-medium text-[#252525]/60">Sartorial Cut</span>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE 3: FULL-WIDTH EDITORIAL BREAK (BOY MUNNA IP WORLD) */}
          <div className="w-full rounded-2xl bg-[#18466b] text-white border-2 border-[#226192] shadow-md p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#EF8557] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 mb-4">
                  <Compass className="size-3.5" />
                  Original Registered Character Brand
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">
                  Boy Munna — <br />
                  <span className="font-semibold text-[#EF8557]">
                    From Storybook Pages To Everyday Wardrobe
                  </span>
                </h3>
                <p className="text-base text-slate-200 mb-6 max-w-xl leading-relaxed">
                  Boy Munna is an original illustrated character brand by Muthu International. Each
                  collection drop pairs playful graphic storytelling with 100% bio-washed nursery
                  cottons and skin-safe water-based eco-inks.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <div className="rounded-xl bg-[#143653] p-3.5 border border-sky-400/30">
                    <span className="text-[#EF8557] font-bold text-sm block mb-1">
                      Zero-Rub Water Inks
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Soft screen prints that stay smooth against sensitive young skin.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#143653] p-3.5 border border-sky-400/30">
                    <span className="text-[#EF8557] font-bold text-sm block mb-1">
                      Original Artwork
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      In-house character graphics developed exclusively by our studio.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#143653] p-3.5 border border-sky-400/30">
                    <span className="text-[#EF8557] font-bold text-sm block mb-1">
                      Tirupur Quality
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Pre-shrunk combed cotton tested for lasting dimensional stability.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/brands/$slug"
                    params={{ slug: "boy-munna" }}
                    className="rounded-lg px-6 py-3 bg-[#EF8557] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#d97346] transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <span>Explore Boy Munna Range</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/11] rounded-2xl bg-white overflow-hidden border-2 border-white shadow-xl">
                  <img
                    src={images.hero}
                    alt="Boy Munna original character kidswear collection – registered trademark by Muthu International"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          3. COLLECTION COORDINATE STUDIO PREVIEW
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="w-full bg-[#F7F3EB] py-16 sm:py-24 border-b border-[#D8D2C5]"
        id="lookbook-studio"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="size-2 bg-[#EF8557]" />
              <span className="text-xs uppercase font-bold tracking-widest text-[#226192]">
                Garment Pairing Studio
              </span>
              <span className="size-2 bg-[#EF8557]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#226192]">
              The Tirupur Collection · Coordinate Preview
            </h2>
            <p className="text-sm text-[#252525]/75 mt-2">
              Preview our factory-crafted tops, bottoms, and size grades across brands, and request
              custom bulk or OEM manufacturing quotes directly from our Tirupur desk.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#D8D2C5] p-6 sm:p-10 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-6">
                {/* Step 1: Choose Top */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#252525]">
                      1. Select Top Silhouette:
                    </span>
                    <span className="text-xs text-[#EF8557] font-bold">{selectedTop.name}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {topOptions.map((top) => (
                      <button
                        key={top.id}
                        type="button"
                        onClick={() => setSelectedTopId(top.id)}
                        className={`rounded-lg p-2.5 text-center transition-all duration-200 border ${
                          selectedTopId === top.id
                            ? "border-[#226192] bg-[#226192] text-white font-bold shadow-sm"
                            : "border-[#D8D2C5] bg-[#F7F3EB] text-[#252525] hover:border-[#226192]"
                        }`}
                      >
                        <span className="block text-xs font-bold line-clamp-1">{top.name}</span>
                        <span className="text-[10px] opacity-85">{top.gsm}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Choose Bottom */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#252525]">
                      2. Select Bottom Silhouette:
                    </span>
                    <span className="text-xs text-[#EF8557] font-bold">{selectedBottom.name}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {bottomOptions.map((bot) => (
                      <button
                        key={bot.id}
                        type="button"
                        onClick={() => setSelectedBottomId(bot.id)}
                        className={`rounded-lg p-2.5 text-center transition-all duration-200 border ${
                          selectedBottomId === bot.id
                            ? "border-[#226192] bg-[#226192] text-white font-bold shadow-sm"
                            : "border-[#D8D2C5] bg-[#F7F3EB] text-[#252525] hover:border-[#226192]"
                        }`}
                      >
                        <span className="block text-xs font-bold line-clamp-1">{bot.name}</span>
                        <span className="text-[10px] opacity-85">{bot.spec}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Choose Size */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#252525] block mb-2">
                    3. Target Size Grade:
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {["2-3Y", "4-5Y", "6-7Y", "8-9Y"].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setLookbookSize(sz)}
                        className={`rounded-lg py-2 text-xs font-bold border transition-all duration-200 ${
                          lookbookSize === sz
                            ? "border-[#EF8557] bg-[#EF8557] text-white shadow-sm"
                            : "border-[#D8D2C5] bg-[#F7F3EB] text-[#252525] hover:border-[#226192]"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* B2B Quote Action */}
                <div className="border-t border-[#D8D2C5] pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] text-[#252525]/65 uppercase tracking-wider block">
                      Selected Set Spec ({lookbookSize})
                    </span>
                    <span className="font-bold text-sm text-[#226192]">
                      {selectedTop.name} + {selectedBottom.name}
                    </span>
                  </div>
                  <Link
                    to="/request-quote"
                    className="rounded-lg px-6 py-3 bg-[#EF8557] hover:bg-[#d97346] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 shadow-sm flex items-center gap-2"
                  >
                    <ClipboardList className="size-4" />
                    <span>Get Quote</span>
                  </Link>
                </div>
              </div>

              {/* Column 2: Coordinate Visual Stage */}
              <div className="lg:col-span-7 flex flex-col items-center">
                <div className="w-full aspect-[16/10] rounded-xl bg-[#F7F3EB] border border-[#D8D2C5] overflow-hidden shadow-inner">
                  <img
                    src={selectedTop.image}
                    alt={`${selectedTop.name} paired with ${selectedBottom.name}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. VERTICALLY INTEGRATED PRODUCTION & QUALITY
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="w-full bg-[#EAE6DE] py-16 sm:py-24 border-b border-[#D8D2C5]"
        id="craftsmanship"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-6">
              <span className="text-xs uppercase font-bold tracking-widest text-[#EF8557] block mb-1">
                Vertically Integrated Production · Tirupur
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#226192] font-bold leading-tight mb-4">
                Crafting Consistency &amp; Quality In Every Cotton Loop
              </h2>
              <p className="text-base text-[#252525]/85 mb-6 leading-relaxed">
                Operating two dedicated facilities across Avinashi Road and Asher Nagar in Tirupur,
                Muthu International controls garment development from raw combed yarn knitting to
                precision cutting, stitching, and quality inspection.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border-l-2 border-[#226192] pl-3">
                  <span className="text-lg font-bold text-[#226192] block">Facility 01</span>
                  <p className="text-sm text-[#252525]/80">
                    14/2 Asher Nagar: Circular Knitting, Bio-Washing &amp; Finishing
                  </p>
                </div>
                <div className="border-l-2 border-[#EF8557] pl-3">
                  <span className="text-lg font-bold text-[#EF8557] block">Facility 02</span>
                  <p className="text-sm text-[#252525]/80">
                    Avinashi Road: Precision Cutting, QC Seaming &amp; Dispatch Hub
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#226192]/25 bg-white shadow-md">
                <img
                  src={images.pageManufacturing}
                  alt="Muthu International Tirupur kidswear manufacturing floor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4 Verified Stat Boxes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white p-6 border border-[#D8D2C5] shadow-sm text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl sm:text-4xl font-bold text-[#226192] block mb-1">25+</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#252525] block">
                Years Experience
              </span>
              <span className="text-sm text-[#252525]/70 mt-1 block">
                Continuous operation since 2000
              </span>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#D8D2C5] shadow-sm text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl sm:text-4xl font-bold text-[#EF8557] block mb-1">4</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#252525] block">
                Proprietary Brands
              </span>
              <span className="text-sm text-[#252525]/70 mt-1 block">
                Kids Korner, X-Zone, H&amp;D Club, Boy Munna
              </span>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#D8D2C5] shadow-sm text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl sm:text-4xl font-bold text-[#226192] block mb-1">
                250,000+
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#252525] block">
                Monthly Capacity
              </span>
              <span className="text-sm text-[#252525]/70 mt-1 block">
                Precision knitted garments per month
              </span>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#D8D2C5] shadow-sm text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl sm:text-4xl font-bold text-[#EF8557] block mb-1">100+</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#252525] block">
                Dedicated Workforce
              </span>
              <span className="text-sm text-[#252525]/70 mt-1 block">
                2 operational factories &amp; 1 warehouse
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. WHOLESALE & B2B DIRECT ALLOCATION GATEWAY
      ══════════════════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#18466b] text-white py-16 border-b border-[#2d628d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EF8557] block mb-1">
              Direct Factory Trade Desk
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Wholesale Supply &amp; Private Label Manufacturing
            </h3>
            <p className="text-base text-slate-200 mt-1 max-w-xl">
              Flexible production runs for boutiques, regional distributors, and national retail
              partners across India. Direct dispatch from our Tirupur warehouse.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/wholesale"
              className="rounded-lg px-6 py-3.5 bg-[#EF8557] hover:bg-[#d97346] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 shadow-md flex items-center gap-2"
            >
              <span>Wholesale Enquiries</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="rounded-lg px-5 py-3.5 border border-white/40 hover:bg-white hover:text-[#18466b] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
