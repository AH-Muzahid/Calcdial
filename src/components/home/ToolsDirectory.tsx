"use client";

import React from "react";
import Link from "next/link";
import { Search, ArrowRight, BookOpen, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { GuideCard } from "./GuideCard";
import { HeroShowcaseCard } from "./HeroShowcaseCard";
import { AdSlot } from "@/components/layout/AdSlot";
import { ToolIcon } from "@/components/common/ToolIcons";

const POPULAR_CALCULATORS = [
  {
    id: "etsy",
    title: "Etsy Fee Calculator",
    subtitle: "Listing, transaction & Offsite Ads margin.",
    href: "/tools/etsy-fee-calculator",
    icon: <ToolIcon slug="etsy" size="md" />,
  },
  {
    id: "shopify",
    title: "Shopify Profit & ROAS Calculator",
    subtitle: "Plan tiers, gateway fees & ad spend ROAS.",
    href: "/tools/shopify-profit-calculator",
    icon: <ToolIcon slug="shopify" size="md" />,
  },
  {
    id: "tiktok",
    title: "TikTok Shop Calculator",
    subtitle: "Referral fees, affiliate cuts & break-even.",
    href: "/tools/tiktok-shop-fee-calculator",
    icon: <ToolIcon slug="tiktok" size="md" />,
  },
  {
    id: "ebay",
    title: "eBay Fee Calculator",
    subtitle: "2026 FVF tiers, $0.40 fixed fee & promoted ads.",
    href: "/tools/ebay-fee-calculator",
    icon: <ToolIcon slug="ebay" size="md" />,
  },
  {
    id: "pod",
    title: "Print-on-Demand (POD)",
    subtitle: "Printify base cost vs. retail margin.",
    href: "/tools/pod-profit-calculator",
    icon: <ToolIcon slug="pod" size="md" />,
  },
  {
    id: "comparison",
    title: "Marketplace Compare",
    subtitle: "Etsy vs. Shopify vs. TikTok fee take rates.",
    href: "/tools/etsy-vs-shopify-vs-tiktok-shop-calculator",
    icon: <ToolIcon slug="comparison" size="md" />,
  },
  {
    id: "stripe-paypal",
    title: "Stripe vs. PayPal Calculator",
    subtitle: "Processor fees & client invoice gross-up.",
    href: "/tools/stripe-vs-paypal-fee-calculator",
    icon: <ToolIcon slug="stripe-paypal" size="md" />,
  },
  {
    id: "all",
    title: "All Calculators & Regional Presets",
    subtitle: "Browse every platform tool and country ratecard.",
    href: "/calculators",
    isViewAll: true,
    icon: (
      <div className="flex size-10 items-center justify-center rounded-xl shrink-0 border border-[#2b5cfd]/20 bg-[#2b5cfd]/10 text-[#2b5cfd]">
        <LayoutGrid className="size-5" aria-hidden="true" />
      </div>
    ),
  },
];

const FEATURED_GUIDES = [
  {
    slug: "how-much-does-etsy-take-from-a-25-dollar-sale",
    title: "How Much Does Etsy Take From a $25 Sale?",
    description:
      "Line-by-line US fee math ($2.83 total), shipping cuts, and Offsite Ads tiers.",
    readTime: "10 min read",
    type: "etsy" as const,
  },
  {
    slug: "how-much-does-shopify-take-per-sale",
    title: "How Much Does Shopify Take Per Sale?",
    description:
      "Basic 2.9% + $0.30 processing rates vs. the 2% third-party gateway surcharge.",
    readTime: "9 min read",
    type: "shopify" as const,
  },
  {
    slug: "tiktok-shop-fees-2026",
    title: "TikTok Shop Fees for Sellers 2026",
    description:
      "6% referral fee, 1.8% + $0.30 processing, and creator affiliate margin examples.",
    readTime: "9 min read",
    type: "tiktok" as const,
  },
  {
    slug: "etsy-vs-shopify-vs-tiktok-shop-comparison",
    title: "Etsy vs. Shopify vs. TikTok Shop Margins",
    description:
      "Head-to-head net payout comparison weighing per-order fees against ad costs.",
    readTime: "10 min read",
    type: "comparison" as const,
  },
];

const MORE_GUIDES = [
  {
    slug: "how-to-calculate-etsy-fees-2026",
    title: "Etsy Fees Explained (2026 Complete Breakdown)",
    tag: "Etsy",
    readTime: "8 min",
  },
  {
    slug: "pod-pricing-strategy-offsite-ads",
    title: "Print-on-Demand Pricing Strategy: Avoiding Offsite Ads Losses",
    tag: "POD",
    readTime: "7 min",
  },
  {
    slug: "pass-payment-processing-fees-to-clients",
    title: "Passing Processing Fees to Clients (Gross-Up Guide)",
    tag: "Payments",
    readTime: "6 min",
  },
  {
    slug: "etsy-regulatory-operating-fee-by-country-2026",
    title: "Etsy Regulatory Operating Fee by Country (2026)",
    tag: "Etsy",
    readTime: "7 min",
  },
  {
    slug: "etsy-10000-offsite-ads-threshold-guide",
    title: "Etsy $10,000 Offsite Ads Mandatory Lock-In Math",
    tag: "Etsy",
    readTime: "7 min",
  },
  {
    slug: "printify-vs-printful-profit-margin-2026",
    title: "Printify vs. Printful Profit Margins (2026)",
    tag: "POD",
    readTime: "7 min",
  },
  {
    slug: "tiktok-shop-refund-fee-and-return-losses-2026",
    title: "TikTok Shop Refund Fees & Return Math (2026)",
    tag: "TikTok",
    readTime: "6 min",
  },
  {
    slug: "shopify-paypal-2-percent-transaction-fee-trap",
    title: "Shopify PayPal 2% Fee Trap & Break-Even Math",
    tag: "Shopify",
    readTime: "6 min",
  },
];

export function ToolsDirectory() {
  return (
    <div className="w-full">
      {/* ===================== HERO SECTION (Cosmic Deep Atmosphere) ===================== */}
      <section
        className="pt-32 pb-24 sm:pb-32 text-center px-4 sm:px-6 min-h-[640px] sm:min-h-[704px] flex flex-col justify-center items-center relative overflow-hidden"
        style={{
          backgroundColor: "#010918",
          backgroundImage: `radial-gradient(ellipse 100% 60% at 50% 50%, rgba(22, 104, 254, 0.95) 0%, rgba(0, 50, 180, 0.45) 45%, transparent 75%), radial-gradient(ellipse 80% 35% at 50% 75%, rgba(255, 255, 255, 0.4) 0%, transparent 65%), linear-gradient(180deg, #010918 0%, #02123b 16%, #003294 34%, #0056ec 50%, #1a6efc 64%, #6baaff 78%, #bed8ff 88%, #eaeef5 95%, #f4f4f5 100%)`,
          backgroundRepeat: "no-repeat",
        }}
        data-header-over-dark="true"
      >
        {/* Background Flared Conic Light Shape */}
        <div className="hero-background-shape" aria-hidden="true">
          <svg viewBox="0 0 1440 850" fill="none" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#heroBackgroundShapeFilter)" style={{ mixBlendMode: "plus-lighter" }}>
              <path d="M774.33 0C774.33 456.393 1186.78 682.164 1393 738H47C253.223 682.164 665.67 456.393 665.67 0H774.33Z" fill="url(#heroBackgroundShapeGradient)" fillOpacity="0.12" />
            </g>
            <defs>
              <filter id="heroBackgroundShapeFilter" x="-65" y="-112" width="1570" height="962" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="56" result="effect1_foregroundBlur" />
              </filter>
              <linearGradient id="heroBackgroundShapeGradient" x1="232.075" y1="100.869" x2="232.075" y2="735.916" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4D90FD" stopOpacity="0" />
                <stop offset="0.25" stopColor="#4D90FD" />
                <stop offset="0.55" stopColor="#76D0F4" />
                <stop offset="0.82" stopColor="#BADFFF" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-3xl mx-auto relative z-10 w-full">
          {/* Glassmorphic Pill Trust Badge */}
          <div className="hero-mindcloud-badge animate-hero-badge mb-6 select-none cursor-default">
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse relative z-10" />
            <span className="relative z-10 font-medium text-xs text-white">Official Rates Verified</span>
            <span className="w-px h-4 bg-white/20 relative z-10" />
            <span className="relative z-10 text-[#badfff] font-semibold text-xs">2026 Updated</span>
          </div>

          {/* Main Headline */}
          <h1 className="animate-hero-title text-3xl sm:text-[44px] md:text-[48px] font-medium tracking-[-1.5px] leading-[1.15] sm:leading-[52px] max-w-3xl mx-auto font-sans">
            <span className="block text-white">Know Your Real Profit.</span>
            <span className="block text-[#d8eeff]">Before You Sell.</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-hero-subtitle mt-4 text-base text-[#badfff]/90 max-w-lg mx-auto leading-relaxed tracking-[-0.16px] font-normal">
            Instant, client-side fee calculators for Etsy, Shopify, TikTok Shop &amp; Stripe with verified platform ratecards.
          </p>

          {/* Compact Floating Search Bar */}
          <div className="animate-hero-cta relative mt-8 max-w-lg mx-auto w-full px-2 sm:px-0">
            <div className="animate-hero-bloom pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-[#2b5cfd]/25 blur-xl transform-gpu" />
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("open-command-menu"));
                }
              }}
              className="flex items-center w-full rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.18)] border border-white/80 p-2 pl-4 gap-2 transition-shadow hover:shadow-[0_16px_36px_rgba(0,0,0,0.22)] focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-[#2b5cfd]/30 cursor-pointer text-left group"
              aria-label="Open search command palette"
            >
              <span className="flex-1 min-w-0 py-2 text-sm text-zinc-500 font-normal font-sans truncate select-none">
                Search seller calculators (Etsy, Shopify, TikTok)...
              </span>
              <div className="hidden sm:inline-flex items-center gap-1 mr-1 px-2 py-1 rounded-lg bg-zinc-100 border border-zinc-200/80 text-xs font-mono font-semibold text-zinc-500">
                <span>⌘</span>
                <span>K</span>
              </div>
              <span
                className="flex size-9 items-center justify-center rounded-xl bg-[#2b5cfd] text-white shadow-xs group-hover:bg-[#2554f6] shrink-0 transition-colors"
                aria-hidden="true"
              >
                <Search className="size-4 stroke-[2.5]" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ===================== STANDALONE LIVE CALCULATOR SHOWCASE ===================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-32 relative z-20 mb-16 sm:mb-24">
        <HeroShowcaseCard />
      </section>

      {/* ===================== POPULAR CALCULATORS ===================== */}
      <section id="tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 font-sans">
              Popular Seller Calculators
            </h2>
            <p className="text-sm text-zinc-600 font-normal mt-2 max-w-xl">
              Select your platform to calculate net payout, deductions, and break-even pricing.
            </p>
          </div>

          <Link
            href="/calculators"
            prefetch={false}
            className="hidden md:inline-flex min-h-10 items-center gap-2 rounded-lg py-2 px-1 text-xs font-semibold text-[#2b5cfd] hover:text-[#2554f6] shrink-0 self-end transition-colors group focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
          >
            <span>View all calculators</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Clean 2-Column Quick-Launch Panel */}
        <div className="rounded-xl border border-zinc-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {POPULAR_CALCULATORS.map((item, index) => {
              const isLastMobile = index === POPULAR_CALCULATORS.length - 2;
              const isLastDesktopRow = index >= POPULAR_CALCULATORS.length - 2;
              const isLeftColumn = index % 2 === 0;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  prefetch={false}
                  className={cn(
                    "group items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-zinc-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2b5cfd]/40",
                    item.isViewAll
                      ? "hidden md:flex bg-zinc-50/70 hover:bg-[#2b5cfd]/5"
                      : "flex hover:bg-zinc-50/80",
                    isLeftColumn && "md:border-r md:border-zinc-100",
                    isLastMobile && "border-b-0 md:border-b",
                    isLastDesktopRow && "md:border-b-0"
                  )}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    {item.icon}
                    <div className="min-w-0">
                      <div
                        className={cn(
                          "text-sm sm:text-base font-semibold tracking-tight transition-colors duration-150 leading-snug",
                          item.isViewAll
                            ? "text-[#2b5cfd]"
                            : "text-zinc-950 group-hover:text-[#2b5cfd]"
                        )}
                      >
                        {item.title}
                      </div>
                      <p className="text-xs text-zinc-500 font-normal mt-0.5 leading-normal">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={cn(
                      "size-4 shrink-0 transition-[color,transform] duration-150 group-hover:translate-x-0.5",
                      item.isViewAll
                        ? "text-[#2b5cfd]"
                        : "text-zinc-400 group-hover:text-[#2b5cfd]"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Bottom Centered View All CTA */}
        <div className="mt-4 flex justify-center md:hidden">
          <Link
            href="/calculators"
            prefetch={false}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-6 py-3 text-xs font-semibold text-[#2b5cfd] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#2b5cfd] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
          >
            <span>View all calculators</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ===================== SPONSOR / ADSENSE PLACEMENT ===================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 sm:my-12">
        <AdSlot position="in-content" />
      </div>

      {/* ===================== GUIDES & RESOURCES ===================== */}
      <section id="guides" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 font-sans">
              Seller Fee Guides &amp; Profit Strategies
            </h2>
            <p className="text-sm text-zinc-600 font-normal mt-2 max-w-xl">
              Understand platform algorithm deductions and protect your profit margins.
            </p>
          </div>

          <Link
            href="/guides"
            prefetch={false}
            className="hidden sm:inline-flex min-h-10 items-center gap-2 rounded-lg py-2 px-1 text-xs font-semibold text-[#2b5cfd] hover:text-[#2554f6] shrink-0 self-end transition-colors group focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
          >
            <span>View all guides</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FEATURED_GUIDES.map((guide) => (
            <GuideCard
              key={guide.slug}
              slug={guide.slug}
              title={guide.title}
              description={guide.description}
              readTime={guide.readTime}
              type={guide.type}
            />
          ))}
        </div>

        {/* Structured Playbook Index */}
        <div className="mt-6 rounded-xl border border-zinc-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="px-4 sm:px-6 py-4 border-b border-zinc-200/80 bg-zinc-50/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-zinc-500" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-zinc-900">
                More Seller Guides
              </h3>
            </div>
            <span className="text-xs font-mono tabular-nums text-zinc-500">
              {MORE_GUIDES.length} guides
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {MORE_GUIDES.map((guide, index) => {
              const isLastMobile = index === MORE_GUIDES.length - 1;
              const isLastDesktopRow = index >= MORE_GUIDES.length - 2;
              const isLeftColumn = index % 2 === 0;

              return (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  prefetch={false}
                  className={cn(
                    "group flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-zinc-100 hover:bg-zinc-50/80 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2b5cfd]/40",
                    isLeftColumn && "md:border-r md:border-zinc-100",
                    isLastMobile && "border-b-0",
                    isLastDesktopRow && "md:border-b-0"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-20 shrink-0 text-center rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-600 group-hover:border-[#2b5cfd]/30 group-hover:bg-[#2b5cfd]/5 group-hover:text-[#2b5cfd] transition-colors">
                      {guide.tag}
                    </span>
                    <span className="text-sm font-medium text-zinc-800 group-hover:text-[#2b5cfd] transition-colors leading-snug">
                      {guide.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline text-xs font-mono tabular-nums text-zinc-500">
                      {guide.readTime}
                    </span>
                    <ArrowRight
                      className="size-4 text-zinc-400 group-hover:text-[#2b5cfd] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        {/* Mobile Bottom Centered View All Guides CTA */}
        <div className="mt-4 flex justify-center sm:hidden">
          <Link
            href="/guides"
            prefetch={false}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-6 py-3 text-xs font-semibold text-[#2b5cfd] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#2b5cfd] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
          >
            <span>View all guides</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Target anchor for smooth scrolling */}
      <div id="all-tools-grid" />
    </div>
  );
}
