import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Menu,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  X,
  Ruler,
  Factory,
  Building2,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitInquiryEmailFn } from "@/lib/booking-server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  COMPANY_ADDRESS_CITY,
  COMPANY_ADDRESS_LINE1,
  COMPANY_CONTACT_PERSON,
  COMPANY_GSTIN,
  COMPANY_LANDLINE,
  COMPANY_NAME,
  COMPANY_OWNER_EMAIL,
  COMPANY_PRIMARY_MOBILE,
  COMPANY_SECONDARY_EMAIL,
  COMPANY_SECONDARY_MOBILE,
  images,
  whyMuthuPoints,
  brandsList,
  sizeCharts,
  type Product,
  type Collection,
  type GalleryItem,
  type Brand,
} from "@/lib/content";

export const primaryNav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Our Brands", to: "/brands" },
  { label: "Collection", to: "/collections" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Our Expertise", to: "/oem-private-label" },
  { label: "Quality", to: "/quality" },
  { label: "Contact", to: "/contact" },
] as const;

export const secondaryNav = [
  { label: "Browse Full Catalogue", to: "/products" },
  { label: "Kids Korner (Flagship)", to: "/brands/kids-korner" },
  { label: "X-Zone (Athleisure)", to: "/brands/x-zone" },
  { label: "H & D Club (Boutique)", to: "/brands/hd-club" },
  { label: "Boy Munna (Character)", to: "/brands/boy-munna" },
  { label: "Wholesale & B2B", to: "/wholesale" },
  { label: "Design & Development", to: "/design-development" },
  { label: "Gallery", to: "/gallery" },
  { label: "Request Quote", to: "/request-quote" },
  { label: "Contact Us", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [brandDropdownOpen, setBrandDropdownOpen] = useState(false);

  const pathname = useLocation({ select: (s) => s.pathname });
  const brandDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setBrandDropdownOpen(false);
  }, [pathname]);

  // Click outside to close brand dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (brandDropdownRef.current && !brandDropdownRef.current.contains(e.target as Node)) {
        setBrandDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-[#FFFFFF] border-b-0 transition-all duration-300">
        {/* ═══ PRIMARY CONSOLIDATED NAVIGATION BAR WITH LOGO ═══ */}
        <div className="w-full bg-[#FFFFFF] border-b-0 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between py-2.5 sm:py-3 gap-4">
            {/* Logo Lockup */}
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-3 transition-opacity hover:opacity-95"
              aria-label="Muthu International Private Ltd Home"
            >
              <img
                src={images.muthuCompanyLogo}
                alt="Muthu International Private Ltd"
                className="h-9 sm:h-11 w-auto object-contain mix-blend-multiply"
                loading="eager"
              />
            </Link>

            <nav
              className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 mx-auto flex-1"
              aria-label="Brand and Category Navigation"
            >
              <Link
                to="/"
                activeOptions={{ exact: true }}
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                Home
              </Link>

              <Link
                to="/about"
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                About
              </Link>

              {/* Our Brands with Interactive Mega Menu */}
              <div className="group relative py-2" ref={brandDropdownRef}>
                <div
                  className="flex items-center gap-1 cursor-pointer select-none py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] group-hover:text-[#226192] transition-colors relative whitespace-nowrap"
                  onClick={() => setBrandDropdownOpen((v) => !v)}
                >
                  <Link
                    to="/brands"
                    className={cn(
                      pathname.startsWith("/brands") &&
                        "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                    )}
                  >
                    Our Brands
                  </Link>
                  <ChevronDown
                    className={cn(
                      "size-3 text-[#EF8557] transition-transform duration-200 group-hover:rotate-180",
                      brandDropdownOpen && "rotate-180",
                    )}
                  />
                </div>

                {/* Dropdown Menu Container (Pure CSS group-hover + state fallback) */}
                <div
                  className={cn(
                    "absolute left-1/2 -translate-x-1/2 top-full pt-1.5 z-50 transition-all duration-150",
                    brandDropdownOpen
                      ? "block opacity-100 pointer-events-auto"
                      : "hidden group-hover:block group-hover:opacity-100 group-hover:pointer-events-auto",
                  )}
                >
                  <div className="w-96 rounded-2xl border-2 border-[#226192]/25 bg-[#FFFFFF] p-4 shadow-2xl transition-all duration-200">
                    <div className="mb-3 border-b border-[#226192]/10 pb-2">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EF8557]">
                        Muthu International Portfolio
                      </p>
                      <p className="text-[11px] text-[#252525]/70">
                        Four specialized kidswear labels · Direct Tirupur manufacturing
                      </p>
                    </div>
                    <div className="space-y-2">
                      {brandsList.map((brand) => (
                        <Link
                          key={brand.id}
                          to="/brands/$slug"
                          params={{ slug: brand.slug }}
                          onClick={() => setBrandDropdownOpen(false)}
                          className="group/item flex items-start justify-between rounded-xl border border-transparent p-2.5 transition-all duration-200 hover:border-[#226192]/20 hover:bg-[#F7F3EB]"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-xs font-bold text-[#226192] group-hover/item:text-[#EF8557]">
                                {brand.name}
                              </span>
                              <span className="text-[10px] font-semibold text-[#EF8557]">
                                · {brand.badge}
                              </span>
                            </div>
                            <p className="line-clamp-1 text-[11px] text-[#252525]/70 mt-0.5">
                              {brand.tagline}
                            </p>
                          </div>
                          <ArrowRight className="size-3.5 text-[#226192]/40 transition-transform group-hover/item:translate-x-1 group-hover/item:text-[#EF8557]" />
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#226192]/10 pt-2.5">
                      <Link
                        to="/brands"
                        onClick={() => setBrandDropdownOpen(false)}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#226192] hover:text-[#EF8557]"
                      >
                        All 4 Brands →
                      </Link>
                      <Link
                        to="/products"
                        onClick={() => setBrandDropdownOpen(false)}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#EF8557] hover:text-[#226192]"
                      >
                        Browse Full Catalogue →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to="/collections"
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                Collection
              </Link>

              <Link
                to="/manufacturing"
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                Manufacturing
              </Link>

              <Link
                to="/oem-private-label"
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                Our Expertise
              </Link>

              <Link
                to="/quality"
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                Quality
              </Link>

              <Link
                to="/contact"
                className="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#252525] hover:text-[#226192] transition-colors relative whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[#226192] font-bold after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-[2.5px] after:bg-[#EF8557]",
                }}
              >
                Contact
              </Link>
            </nav>

            {/* Right: Get Quote CTA & Mobile Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                to="/request-quote"
                className="hidden sm:flex items-center gap-1.5 rounded-lg border border-[#226192] bg-[#226192] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#EF8557] hover:border-[#EF8557] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Get Quote</span>
                <ArrowRight className="size-3" />
              </Link>

              {/* Mobile Hamburger Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="rounded-lg border border-[#226192]/30 text-[#226192] hover:bg-[#226192]/10 lg:hidden transition-colors"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <X className="size-5 text-[#EF8557]" /> : <Menu className="size-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content overlap */}
      <div className="h-[54px] sm:h-[60px] bg-[#FFFFFF]" />

      {/* ═══ MOBILE DRAWER ═══ */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-[#18466b] px-6 pb-10 pt-24 text-[#FFFFFF] transition-all duration-300 lg:hidden",
          open ? "visible opacity-100 translate-x-0" : "invisible opacity-0 translate-x-full",
        )}
      >
        <div className="overflow-y-auto">
          {/* 4 Brands Section in Mobile Drawer */}
          <div className="mb-4 rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 p-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EF8557] mb-2">
              Our 4 Kidswear Brands
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {brandsList.map((b) => (
                <Link
                  key={b.id}
                  to="/brands/$slug"
                  params={{ slug: b.slug }}
                  className="rounded-xl border border-[#FFFFFF]/20 p-2 font-bold text-[#FFFFFF] hover:bg-[#EF8557] hover:border-[#EF8557] transition-colors"
                >
                  <span className="block text-xs">{b.name}</span>
                  <span className="block text-[10px] font-normal text-slate-300">{b.badge}</span>
                </Link>
              ))}
            </div>
          </div>

          <nav
            className="flex flex-col divide-y divide-[#FFFFFF]/15"
            aria-label="Mobile Navigation"
          >
            <Link
              to="/"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              About
            </Link>
            <Link
              to="/brands"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557] flex items-center justify-between"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              <span>Our Brands</span>
              <span className="text-[10px] text-[#EF8557] uppercase font-bold tracking-wider">
                4 Brands
              </span>
            </Link>
            <Link
              to="/collections"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Collection
            </Link>
            <Link
              to="/products"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Product Catalogue
            </Link>
            <Link
              to="/manufacturing"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Manufacturing
            </Link>
            <Link
              to="/oem-private-label"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Our Expertise
            </Link>
            <Link
              to="/quality"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Quality
            </Link>
            <Link
              to="/contact"
              className="py-3 text-sm font-semibold tracking-wide text-slate-100 hover:text-[#EF8557]"
              activeProps={{ className: "text-[#EF8557] font-bold" }}
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-6 space-y-2 border-t border-[#FFFFFF]/20 pt-4">
          <Link
            to="/request-quote"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#EF8557] bg-[#EF8557] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300"
          >
            <span>Get Quote</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/wholesale"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#FFFFFF]/30 bg-transparent text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300"
          >
            <Building2 className="size-4 text-[#EF8557]" />
            <span>Wholesale &amp; B2B Enquiries</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#226192]/20 bg-[#226192] text-[#EAE6DE]">
      {/* Manufacturing & B2B Trade Banner */}
      <div className="border-b border-[#FFFFFF]/15 bg-[#1B4E75] py-4 text-xs">
        <div className="page-shell flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Factory className="size-5 shrink-0 text-[#EF8557]" />
            <span>
              <strong>Muthu International Private Limited (Est. 2000):</strong> Specialized
              kidswear garment manufacturing, wholesale supply, and OEM private label production
              from Tirupur, Tamil Nadu.
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-semibold text-[#EAE6DE]/85">
            <span>✦ 2 Operational Factories</span>
            <span>✦ 100% Combed Cotton</span>
            <span>✦ Pan-India &amp; OEM Supply</span>
          </div>
        </div>
      </div>

      <div className="page-shell py-16 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Parent Business & Brand Heritage */}
          <div>
            <div className="inline-block rounded-xl border border-[#FFFFFF]/20 bg-[#EAE6DE] px-3 py-2 shadow-sm">
              <img
                src={images.muthuCompanyLogo}
                alt={COMPANY_NAME}
                className="h-11 w-auto object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#EAE6DE]/85">
              Over 25 years of specialized kidswear manufacturing experience in Tirupur, Tamil Nadu.
              Established in 2000 with 2 operational factories, an in-house design studio, and over
              100 dedicated employees.
            </p>
            <div className="mt-5 border-t border-[#FFFFFF]/15 pt-4 text-xs sm:text-sm">
              <span className="block font-bold uppercase tracking-wider text-[#EF8557]">
                Corporate &amp; Factory Desk:
              </span>
              <p className="mt-1 font-semibold text-[#FFFFFF]">{COMPANY_NAME}</p>
              <p className="mt-0.5 text-[#EAE6DE]/85">
                {COMPANY_ADDRESS_LINE1},
                <br />
                {COMPANY_ADDRESS_CITY}
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-[#EAE6DE]/85">
                GST No: {COMPANY_GSTIN}
              </p>
              <p className="mt-1.5 text-[#EAE6DE]/85">
                Contact: <strong>{COMPANY_CONTACT_PERSON}</strong>
              </p>
              <p className="mt-0.5 text-[#EAE6DE]/85">
                Mob: {COMPANY_PRIMARY_MOBILE} / {COMPANY_SECONDARY_MOBILE}
              </p>
              <p className="mt-0.5 text-[#EAE6DE]/80">Ph: {COMPANY_LANDLINE}</p>
              <p className="mt-1.5 break-all font-semibold text-[#EAE6DE]/90">
                Email: {COMPANY_OWNER_EMAIL}
              </p>
              <p className="mt-0.5 break-all text-[#EAE6DE]/75">{COMPANY_SECONDARY_EMAIL}</p>
            </div>
          </div>

          {/* 2. Our 4 Brands Portfolio */}
          <div>
            <p className="label-track mb-4 text-[#EF8557]">Our 4 Brands</p>
            <ul className="space-y-3 text-xs">
              {brandsList.map((b) => (
                <li key={b.id} className="border-b border-[#FFFFFF]/10 pb-2">
                  <Link
                    to="/brands/$slug"
                    params={{ slug: b.slug }}
                    className="font-bold text-[#FFFFFF] hover:text-[#EF8557] transition-colors flex items-center justify-between"
                  >
                    <span>{b.name}</span>
                    <span className="text-[11px] font-medium text-[#EF8557]">{b.badge}</span>
                  </Link>
                  <p className="text-xs sm:text-sm text-[#EAE6DE]/80 mt-0.5">{b.positioning}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Manufacturing & Catalogue Links */}
          <div>
            <p className="label-track mb-4 text-[#EF8557]">Manufacturing &amp; Catalogue</p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/products" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Kidswear Product Catalogue
                </Link>
              </li>
              <li>
                <Link to="/collections" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Seasonal Collections
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Manufacturing Facilities
                </Link>
              </li>
              <li>
                <Link to="/oem-private-label" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  OEM &amp; Private Label Expertise
                </Link>
              </li>
              <li>
                <Link to="/design-development" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Design &amp; Development Studio
                </Link>
              </li>
              <li>
                <Link to="/quality" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Child Safety &amp; Quality Standards
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Wholesale &amp; Bulk Enquiries
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#EAE6DE]/85 hover:text-[#FFFFFF]">
                  Contact Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. B2B & OEM Enquiries */}
          <div>
            <p className="label-track mb-4 text-[#EF8557]">Partner With Us</p>
            <p className="text-sm leading-relaxed text-[#EAE6DE]/85">
              Connect with our Tirupur manufacturing and sourcing team for wholesale distribution,
              private-label production, custom sampling, and seasonal line sheets.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                to="/request-quote"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#EF8557] bg-[#EF8557] px-4 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:bg-[#EF8557]/90 hover:-translate-y-0.5"
              >
                <span>Get Manufacturing Quote</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#FFFFFF]/30 bg-transparent px-4 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:bg-[#FFFFFF]/10 hover:-translate-y-0.5"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>

            <div className="mt-6 border-t border-[#FFFFFF]/15 pt-4">
              <div className="flex items-center gap-2 text-xs text-[#EAE6DE]/85">
                <ShieldCheck className="size-4 shrink-0 text-[#EF8557]" />
                <span>AZO-Free Certified Dyes · Export-Grade QC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights Bar */}
        <div className="mt-14 border-t border-[#FFFFFF]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE6DE]/75">
          <p>
            © {new Date().getFullYear()} Muthu International Private Limited. All rights reserved.
            Kids Korner, X-Zone, H&amp;D Club, and Boy Munna are official garment brands.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/about" className="hover:text-[#FFFFFF]">
              About Us
            </Link>
            <Link to="/sustainability" className="hover:text-[#FFFFFF]">
              Sustainability
            </Link>
            <Link to="/gallery" className="hover:text-[#FFFFFF]">
              Gallery
            </Link>
            <Link to="/contact" className="hover:text-[#FFFFFF]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.style.setProperty("--scroll-progress", "1");
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.98;
      const end = vh * 0.68;

      let progress: number;
      if (rect.top <= end || rect.bottom <= vh) {
        progress = 1;
      } else if (rect.top >= start) {
        progress = 0;
      } else {
        const linear = (start - rect.top) / Math.max(start - end, 1);
        progress = 1 - Math.pow(1 - Math.min(Math.max(linear, 0), 1), 2);
      }

      element.style.setProperty("--scroll-progress", progress.toFixed(3));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return ref;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScrollProgress<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("scroll-reveal", className)}>
      {children}
    </div>
  );
}

export function ScrollMedia({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScrollProgress<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("scroll-media", className)}>
      {children}
    </div>
  );
}

export interface PageHeroAction {
  label: string;
  to?: string;
  href?: string;
}

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  tagline?: string;
  text: string;
  secondaryText?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: "center" | "top" | "bottom";
  backLink?: { to: string; label: string; meta?: string };
  primaryAction?: PageHeroAction;
  secondaryAction?: PageHeroAction;
  highlights?: { icon?: ReactNode; label: string }[];
  children?: ReactNode;
  minHeightClass?: string;
}

export function PageHero({
  eyebrow,
  title,
  accentTitle,
  tagline,
  text,
  secondaryText,
  image = images.bloomHero || images.hero,
  imageAlt,
  imagePosition = "center",
  backLink,
  primaryAction,
  secondaryAction,
  highlights,
  children,
  minHeightClass = "min-h-[560px] lg:min-h-[680px]",
}: PageHeroProps) {
  const objectPositionClass =
    imagePosition === "top"
      ? "object-top"
      : imagePosition === "bottom"
        ? "object-bottom"
        : "object-center";

  const renderAction = (action: PageHeroAction, variant: "primary" | "secondary") => {
    const className =
      variant === "primary"
        ? "rounded-lg px-7 py-3.5 bg-[#EF8557] hover:bg-[#d97346] text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 inline-flex items-center gap-2 border border-orange-400/30"
        : "rounded-lg px-6 py-3.5 bg-white/10 backdrop-blur-sm border-2 border-white/80 hover:bg-white hover:text-[#252525] text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-1.5";

    const content = (
      <>
        <span>{action.label}</span>
        <ArrowRight className={variant === "primary" ? "size-4" : "size-4 text-[#EF8557]"} />
      </>
    );

    if (action.href) {
      return (
        <a href={action.href} className={className}>
          {content}
        </a>
      );
    }

    return (
      <Link to={action.to || "/request-quote"} className={className}>
        {content}
      </Link>
    );
  };

  return (
    <section
      className={cn(
        "relative w-full bg-[#164468] text-white overflow-hidden flex items-center border-b border-[#D8D2C5]",
        minHeightClass,
      )}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          width={1600}
          height={900}
          alt={imageAlt || title}
          loading="eager"
          decoding="async"
          className={cn(
            "hero-media-anim w-full h-full object-cover brightness-[0.78] contrast-[1.05]",
            objectPositionClass,
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2a41]/92 via-[#0d2a41]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a41]/85 via-transparent to-[#0d2a41]/30" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:py-28">
        {backLink && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4">
            <Link
              to={backLink.to}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#EF8557]"
            >
              <ArrowLeft className="size-4" />
              <span>{backLink.label}</span>
            </Link>
            {backLink.meta && (
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#cfe5ff]">
                {backLink.meta}
              </span>
            )}
          </div>
        )}

        <Reveal className="hero-copy max-w-2xl sm:max-w-3xl flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="size-3 rounded-sm bg-[#EF8557]" />
            <span className="text-xs uppercase tracking-widest text-[#cfe5ff] font-bold">
              {eyebrow}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white font-bold leading-[1.08] tracking-tight mb-4">
            {title}
            {accentTitle && (
              <>
                <br />
                <span className="font-semibold text-[#EF8557]">{accentTitle}</span>
              </>
            )}
          </h1>

          {tagline && (
            <p className="text-lg sm:text-xl font-medium text-[#EF8557] mb-3">
              &ldquo;{tagline}&rdquo;
            </p>
          )}

          <p className="text-sm sm:text-lg text-slate-200 max-w-xl leading-relaxed">
            {text}
          </p>

          {secondaryText && (
            <p className="mt-3 text-sm text-slate-300 max-w-xl leading-relaxed">
              {secondaryText}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryAction && renderAction(primaryAction, "primary")}
              {secondaryAction && renderAction(secondaryAction, "secondary")}
            </div>
          )}

          {highlights && highlights.length > 0 && (
            <div className="mt-8 pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
              {highlights.map((item) => (
                <span key={item.label} className="flex items-center gap-1.5">
                  {item.icon}
                  {item.label}
                </span>
              ))}
            </div>
          )}
        </Reveal>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mb-10 sm:mb-12">
      <p className="label-track mb-3 flex items-center gap-2.5 text-[#EF8557]">
        <span className="size-1.5 rounded-full bg-[#EF8557]" />
        {eyebrow}
      </p>
      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
        <h2
          className={cn(
            "font-sans text-3xl font-extrabold uppercase tracking-tight sm:text-5xl",
            light ? "text-[#FFFFFF]" : "text-[#226192]",
          )}
        >
          {title}
        </h2>
        {text && (
          <p
            className={cn(
              "max-w-xl text-base leading-relaxed",
              light ? "text-[#EAE6DE]/85" : "text-[#252525]/80",
            )}
          >
            {text}
          </p>
        )}
      </div>
    </Reveal>
  );
}

// ═════════════════════════════════════════════════════════════════
// CORPORATE PRODUCT CATALOGUE CARD
// ═════════════════════════════════════════════════════════════════
export function ProductCard({ product }: { product: Product }) {
  const uniqueSizes = Array.from(new Set(product.variants?.map((v) => v.size) || [])).slice(0, 4);

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-[0_14px_32px_rgba(34,97,146,0.12)]">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="flex flex-1 flex-col justify-between">
        {/* Stable Primary Media Frame (No hover swap, no promotional overlays) */}
        <div className="aspect-[4/5] w-full overflow-hidden bg-[#EAE6DE]/60">
          <img
            src={product.image}
            width={1024}
            height={1280}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top"
            alt={product.name}
          />
        </div>

        {/* Card Content */}
        <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
              <span className="text-[#EF8557]">{product.brandName}</span>
              <span className="text-[#252525]/65">{product.gender}</span>
            </div>

            <h3 className="mt-1.5 font-sans text-base sm:text-lg font-bold uppercase tracking-tight text-[#226192] transition-colors group-hover:text-[#EF8557] line-clamp-1">
              {product.name}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#252525]/80">
              {product.description}
            </p>

            {/* Size Chips */}
            {uniqueSizes.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold uppercase text-[#252525]/65 mr-0.5">
                  Sizes:
                </span>
                {uniqueSizes.map((size) => (
                  <span
                    key={size}
                    className="rounded-md border border-[#226192]/20 bg-[#EAE6DE]/50 px-2 py-0.5 text-xs font-semibold text-[#226192]"
                  >
                    {size}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Action */}
          <div className="mt-5 border-t border-[#226192]/15 pt-3.5 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#226192] group-hover:text-[#EF8557] transition-colors">
              View Style Details
            </span>
            <span className="flex size-7 items-center justify-center rounded-lg border border-[#226192]/30 text-[#226192] group-hover:bg-[#226192] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="size-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

// ═════════════════════════════════════════════════════════════════
// BRAND CARD FOR HOMEPAGE & BRAND DIRECTORY
// ═════════════════════════════════════════════════════════════════
export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-[0_14px_34px_rgba(34,97,146,0.12)]">
      <div>
        <div className="aspect-[16/10] overflow-hidden bg-[#EAE6DE]">
          <img
            src={brand.bannerImage}
            width={1200}
            height={750}
            loading="lazy"
            alt={brand.name}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EF8557]">
            {brand.role}
          </p>
          <h3 className="mt-1.5 font-sans text-2xl font-bold uppercase text-[#226192] group-hover:text-[#EF8557] transition-colors">
            {brand.name}
          </h3>
          <p className="mt-1.5 text-base font-medium text-[#226192]/85">
            &ldquo;{brand.tagline}&rdquo;
          </p>
          <p className="mt-3 text-base leading-relaxed text-[#252525]/80">{brand.description}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {brand.featuredCategories.map((cat) => (
              <span
                key={cat}
                className="rounded-md border border-[#226192]/15 bg-[#EAE6DE]/60 px-2.5 py-1 text-xs font-semibold text-[#226192]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#226192]/15 p-6 pt-4 sm:px-8">
        <Link
          to="/brands/$slug"
          params={{ slug: brand.slug }}
          className="group/btn inline-flex w-full items-center justify-between rounded-lg border border-[#226192] bg-[#226192] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:border-[#EF8557] hover:bg-[#EF8557]"
        >
          <span>Explore {brand.name}</span>
          <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

// ═════════════════════════════════════════════════════════════════
// SIZE GUIDE MODAL
// ═════════════════════════════════════════════════════════════════
export function SizeGuideModal({
  category = "tshirts",
  isOpen,
  onClose,
}: {
  category?: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [unit, setUnit] = useState<"inches" | "cm">("inches");

  if (!isOpen) return null;

  const chartData = sizeCharts[category] ?? sizeCharts["tshirts"] ?? [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252525]/75 p-4 backdrop-blur-sm">
      <div className="modal-pop w-full max-w-2xl rounded-2xl border border-[#226192] bg-[#EAE6DE] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#226192]/20 pb-4">
          <div className="flex items-center gap-2">
            <Ruler className="size-5 text-[#EF8557]" />
            <h3 className="font-sans text-lg font-bold uppercase text-[#226192]">
              Garment Size Guide &amp; Measurements
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#252525]/70 transition-colors hover:bg-[#226192]/10 hover:text-[#EF8557]"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-[#252525]/75">
            Measured flat across actual children&apos;s garment specs. Pre-shrunk cotton (&lt; 5%
            shrinkage).
          </p>
          <div className="flex overflow-hidden rounded-lg border border-[#226192]/30">
            <button
              type="button"
              onClick={() => setUnit("inches")}
              className={`px-3 py-1 text-xs font-bold ${
                unit === "inches" ? "bg-[#226192] text-[#FFFFFF]" : "bg-[#FFFFFF] text-[#226192]"
              }`}
            >
              Inches
            </button>
            <button
              type="button"
              onClick={() => setUnit("cm")}
              className={`px-3 py-1 text-xs font-bold ${
                unit === "cm" ? "bg-[#226192] text-[#FFFFFF]" : "bg-[#FFFFFF] text-[#226192]"
              }`}
            >
              Centimeters
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-x-auto border border-[#226192]/20 bg-[#FFFFFF]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#226192]/20 bg-[#EAE6DE]/60 text-[10px] font-bold uppercase tracking-wider text-[#226192]">
              <tr>
                <th className="p-2.5">Size</th>
                <th className="p-2.5">Age Group</th>
                <th className="p-2.5">Chest</th>
                <th className="p-2.5">Waist</th>
                <th className="p-2.5">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#226192]/10">
              {chartData.map((row) => (
                <tr key={row.size} className="hover:bg-[#EAE6DE]/30">
                  <td className="p-2.5 font-bold text-[#226192]">{row.size}</td>
                  <td className="p-2.5 text-[#252525]/80">{row.ageGroup}</td>
                  <td className="p-2.5 font-semibold text-[#252525]">
                    {unit === "inches" ? row.chestInches : row.chestCm}
                  </td>
                  <td className="p-2.5 font-semibold text-[#252525]">
                    {unit === "inches" ? row.waistInches : row.waistCm}
                  </td>
                  <td className="p-2.5 font-semibold text-[#252525]">
                    {unit === "inches" ? row.lengthInches : row.lengthCm}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 border-t border-[#226192]/15 pt-3 flex justify-between items-center text-xs text-[#252525]/70">
          <span>Standard garment grading for kids ages 1–16 years.</span>
          <Button
            size="sm"
            onClick={onClose}
            className="rounded-lg bg-[#226192] font-bold text-[#FFFFFF] hover:bg-[#EF8557]"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-[0_14px_32px_rgba(34,97,146,0.12)] md:grid-cols-12 md:items-center">
      <div className="p-8 md:col-span-5">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EF8557]">
          {collection.season}
        </span>
        <h3 className="mt-2 font-sans text-2xl font-bold uppercase tracking-tight text-[#226192] transition-colors group-hover:text-[#EF8557] sm:text-3xl">
          {collection.name}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[#252525]/85">{collection.description}</p>
        <p className="mt-3 text-sm font-medium text-[#226192]">{collection.highlight}</p>
        <div className="mt-6">
          <Link
            to="/collections/$slug"
            params={{ slug: collection.slug }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#226192] bg-[#226192] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition-all duration-300 hover:bg-[#EF8557] hover:border-[#EF8557]"
          >
            <span>View Collection ({collection.productCount} styles)</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-[#EAE6DE] md:col-span-7">
        <img
          src={collection.image}
          loading="lazy"
          width={1536}
          height={1024}
          className="size-full object-cover"
          alt={collection.name}
        />
      </div>
    </article>
  );
}

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#226192] py-20 text-[#FFFFFF] sm:py-28">
      <div className="pointer-events-none absolute -right-20 -top-20 size-96 rounded-full border border-[#FFFFFF]/10" />
      <div className="page-shell relative">
        <Reveal>
          <div className="flex items-center gap-2 text-[#EF8557]">
            <span className="size-2 rounded-full bg-[#EF8557]" />
            <p className="label-track text-[#EF8557]">B2B &amp; Wholesale Sourcing</p>
          </div>
          <h2 className="display-title mt-4 max-w-4xl text-4xl tracking-tight text-[#FFFFFF] sm:text-6xl lg:text-7xl">
            Partner With <span className="text-outline-white">Muthu International</span>.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EAE6DE]/85 sm:text-lg">
            Whether you are sourcing wholesale kidswear across our four proprietary brands or
            commissioning custom OEM and private-label production, our Tirupur factories deliver
            consistent quality at scale.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/request-quote"
              className="group inline-flex items-center gap-3 rounded-lg border border-[#EF8557] bg-[#EF8557] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFFFFF] shadow-sm transition-all duration-300 hover:bg-[#EF8557]/90 hover:-translate-y-0.5"
            >
              <span>Get Quote</span>
              <span className="flex size-5 items-center justify-center rounded-full bg-[#FFFFFF]/25 text-[#FFFFFF] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#FFFFFF] group-hover:text-[#EF8557]">
                <ArrowRight className="size-3" />
              </span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg border border-[#EAE6DE]/40 bg-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#EAE6DE] transition-all duration-300 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF] hover:-translate-y-0.5"
            >
              View Product Catalogue
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InquiryForm({
  kind,
  initialProduct,
}: {
  kind: "contact" | "quote";
  initialProduct?: string;
}) {
  const [sent, setSent] = useState(false);
  const [emailSentByServer, setEmailSentByServer] = useState(true);
  const [dispatchMessage, setDispatchMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [brand, setBrand] = useState(initialProduct || "Kids Korner");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) return;
    setSubmitting(true);
    try {
      const res = await submitInquiryEmailFn({
        data: {
          kind,
          fullName,
          companyName,
          email,
          phone,
          cityState,
          brand,
          message,
        },
      });
      setEmailSentByServer(res?.emailSentByServer ?? false);
      setDispatchMessage(res?.message || "");
    } catch (err) {
      console.warn("Inquiry submit error:", err);
      setEmailSentByServer(false);
      setDispatchMessage("Automated email server could not be reached.");
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  };

  const fallbackMailtoUrl = `mailto:${COMPANY_OWNER_EMAIL}?subject=${encodeURIComponent(
    `[${kind === "quote" ? "Quote Request" : "Contact Enquiry"}] ${fullName} - ${brand}`,
  )}&body=${encodeURIComponent(
    `Full Name: ${fullName}\nCompany / Brand: ${companyName}\nEmail: ${email}\nPhone: ${phone}\nCity / State: ${cityState}\nBrand: ${brand}\n\nMessage:\n${message}`,
  )}`;

  if (sent) {
    return (
      <div className="modal-pop rounded-2xl border border-[#226192] bg-[#FFFFFF] p-8 sm:p-12 text-center shadow-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-xl border border-[#EF8557] bg-[#226192] text-[#EF8557]">
          <CheckCircle2 className="size-8" />
        </div>
        <p className="label-track mt-6 text-[#EF8557]">
          {emailSentByServer
            ? "Enquiry Received & Dispatched"
            : "Enquiry Recorded · Manual Email Fallback"}
        </p>
        <h3 className="mt-2 font-sans text-2xl font-bold uppercase text-[#226192] sm:text-3xl">
          Thank you.
        </h3>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#252525]/80">
          {emailSentByServer
            ? `Your enquiry has been received and emailed directly to our factory desk (${COMPANY_OWNER_EMAIL}). Our team from Muthu International will get in touch within 24 hours.`
            : dispatchMessage ||
              `We recorded your enquiry, but automated server email delivery was unavailable. Please click below to send it directly to ${COMPANY_OWNER_EMAIL} via your email app.`}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {!emailSentByServer && (
            <a
              href={fallbackMailtoUrl}
              className="rounded-lg border border-[#EF8557] bg-[#EF8557] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] transition-all duration-300 hover:bg-[#226192] hover:border-[#226192]"
            >
              Send via Email App
            </a>
          )}
          <button
            className="rounded-lg border border-[#226192] bg-[#226192] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] transition-all duration-300 hover:bg-[#EF8557] hover:border-[#EF8557]"
            onClick={() => {
              setSent(false);
              setFullName("");
              setCompanyName("");
              setEmail("");
              setPhone("");
              setCityState("");
              setMessage("");
            }}
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192]">
        Full Name *
        <Input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="h-12 rounded-lg border-[#226192]/25 bg-[#FFFFFF] px-4 text-sm text-[#252525] placeholder:text-[#252525]/45 focus:border-[#226192] focus:ring-1 focus:ring-[#226192] transition-colors"
          placeholder="Enter your full name"
        />
      </label>

      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192]">
        Company / Brand Name *
        <Input
          required
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="h-12 rounded-lg border-[#226192]/25 bg-[#FFFFFF] px-4 text-sm text-[#252525] placeholder:text-[#252525]/45 focus:border-[#226192] focus:ring-1 focus:ring-[#226192] transition-colors"
          placeholder="Enter company or retail store name"
        />
      </label>

      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192]">
        Business Email *
        <Input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-lg border-[#226192]/25 bg-[#FFFFFF] px-4 text-sm text-[#252525] placeholder:text-[#252525]/45 focus:border-[#226192] focus:ring-1 focus:ring-[#226192] transition-colors"
          placeholder="name@company.com"
        />
      </label>

      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192]">
        Phone / WhatsApp *
        <Input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="h-12 rounded-lg border-[#226192]/25 bg-[#FFFFFF] px-4 text-sm text-[#252525] placeholder:text-[#252525]/45 focus:border-[#226192] focus:ring-1 focus:ring-[#226192] transition-colors"
          placeholder="+91 XXXXX XXXXX"
        />
      </label>

      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192]">
        City / State *
        <Input
          required
          value={cityState}
          onChange={(e) => setCityState(e.target.value)}
          className="h-12 rounded-lg border-[#226192]/25 bg-[#FFFFFF] px-4 text-sm text-[#252525] placeholder:text-[#252525]/45 focus:border-[#226192] focus:ring-1 focus:ring-[#226192] transition-colors"
          placeholder="Your city and state"
        />
      </label>

      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192]">
        Interested Brand *
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="h-12 rounded-lg border border-[#226192]/25 bg-[#FFFFFF] px-4 text-sm font-medium text-[#252525] focus:border-[#226192] focus:ring-1 focus:ring-[#226192] focus:outline-none cursor-pointer transition-colors"
        >
          <option value="Kids Korner">Kids Korner (Flagship Kidswear)</option>
          <option value="X-Zone">X-Zone (Athleisure &amp; Streetwear)</option>
          <option value="H&D Club">H&amp;D Club (Boutique Tailoring)</option>
          <option value="Boy Munna">Boy Munna (Original Character Brand)</option>
          <option value="Private Label OEM">OEM / Private Label Production</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#226192] sm:col-span-2">
        Detailed Brief / Specifications *
        <Textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="rounded-lg border-[#226192]/25 bg-[#FFFFFF] p-4 text-[#252525] focus:border-[#226192] focus:ring-1 focus:ring-[#226192] transition-colors"
          placeholder="Please describe your requirements, volume targets, delivery locations, or specific garment questions..."
        />
      </label>

      <div className="sm:col-span-2">
        <Button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-lg border border-[#226192] bg-[#226192] text-xs font-bold uppercase tracking-[0.18em] text-[#FFFFFF] shadow-sm transition-all duration-300 hover:border-[#EF8557] hover:bg-[#EF8557] hover:-translate-y-0.5 cursor-pointer"
        >
          {submitting ? "Sending to Factory Desk..." : "Submit Enquiry"}
        </Button>
      </div>
    </form>
  );
}

export function ProcessList({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, idx) => (
        <li
          key={idx}
          className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-md"
        >
          <span className="text-xs font-bold text-[#EF8557]">STEP 0{idx + 1}</span>
          <p className="mt-2 text-sm font-semibold text-[#226192]">{it}</p>
        </li>
      ))}
    </ol>
  );
}

export function ContentBand({
  title,
  text,
  ctaText,
  ctaTo,
}: {
  title: string;
  text: string;
  ctaText?: string;
  ctaTo?: string;
}) {
  return (
    <section className="border-y border-[#226192]/20 bg-[#EAE6DE] py-14">
      <div className="page-shell flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-sans text-2xl font-bold uppercase text-[#226192]">{title}</h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#252525]/85">{text}</p>
        </div>
        {ctaText && ctaTo && (
          <Link
            to={ctaTo}
            className="shrink-0 rounded-lg border border-[#226192] bg-[#226192] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#EF8557] hover:border-[#EF8557] transition-all duration-300"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}

export function ManufacturingStorySection() {
  return (
    <section className="bg-[#EAE6DE] py-20 sm:py-28 border-t border-[#226192]/20">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Genuine Manufacturing Heritage"
          title="From Yarn to Wardrobe Since 2000"
          text="Muthu International's two operational factories in Tirupur power all four brands with export-grade fabric knitting, bio-polishing, and precision cutting."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {whyMuthuPoints.slice(0, 3).map((pt) => (
            <div
              key={pt.number}
              className="rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-md"
            >
              <span className="font-mono text-xs font-bold text-[#EF8557]">{pt.number}</span>
              <h4 className="mt-2 font-sans text-lg font-bold uppercase text-[#226192]">
                {pt.title}
              </h4>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#252525]/80">{pt.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryWithLightbox({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelected(item)}
            className="group cursor-pointer rounded-2xl border border-[#226192]/20 bg-[#FFFFFF] overflow-hidden shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#EF8557] hover:shadow-lg"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#EAE6DE]">
              <img
                src={item.image}
                alt={item.title}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#EF8557]">
                {item.category}
              </span>
              <h4 className="mt-1 font-sans text-base sm:text-lg font-bold text-[#226192]">{item.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#252525]/80">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252525]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-pop max-w-3xl rounded-2xl border border-[#226192] bg-[#EAE6DE] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EF8557]">
                  {selected.category}
                </span>
                <h3 className="font-sans text-lg font-bold text-[#226192]">{selected.title}</h3>
              </div>
              <Button size="sm" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CorporateMarquee({ className = "" }: { className?: string }) {
  const tickerItems = (
    <span className="inline-flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 whitespace-nowrap">
      <span className="inline-flex items-center gap-2">
        <span className="size-2 bg-[#EF8557] rounded-full inline-block" />
        MUTHU INTERNATIONAL PRIVATE LIMITED
      </span>
      <span className="text-[#EF8557]">✦</span>
      <span>ESTABLISHED 2000 IN TIRUPUR</span>
      <span className="text-[#EF8557]">✦</span>
      <span>25+ YEARS GARMENT HERITAGE</span>
      <span className="text-[#EF8557]">✦</span>
      <span>4 IN-HOUSE BRANDS: KIDS KORNER · X-ZONE · H&amp;D CLUB · BOY MUNNA</span>
      <span className="text-[#EF8557]">✦</span>
      <span>100% BIO-WASHED COMBED COTTON</span>
      <span className="text-[#EF8557]">✦</span>
      <span>AZO-FREE SKIN-SAFE DYES</span>
      <span className="text-[#EF8557]">✦</span>
      <span>OEM, PRIVATE LABEL &amp; WHOLESALE PRODUCTION — PAN-INDIA DISTRIBUTION</span>
      <span className="text-[#EF8557]">✦</span>
      <span>HOTLINE: +91 97878 06802 / +91 94432 38068 (PH: 0421-4248068)</span>
      <span className="text-[#EF8557]">✦</span>
      <span>GSTIN: 33AARCM6569Q1ZD</span>
      <span className="text-[#EF8557]">✦</span>
      <span>FACTORY 01: 14/2, ASHER NAGAR · FACTORY 02: AVINASHI ROAD, TIRUPUR - 641603</span>
      <span className="text-[#EF8557]">✦</span>
    </span>
  );

  return (
    <div
      className={cn(
        "w-full bg-[#18466b] text-white py-3.5 border-y border-[#2d628d] overflow-hidden select-none",
        className,
      )}
    >
      <div className="marquee-track text-white text-[11px] sm:text-xs font-bold tracking-widest uppercase">
        {tickerItems}
        <span aria-hidden="true">{tickerItems}</span>
      </div>
    </div>
  );
}
