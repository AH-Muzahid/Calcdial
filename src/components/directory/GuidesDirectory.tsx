"use client";

import React, { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { GuideCard } from "@/components/home/GuideCard";
import { AdSlot } from "@/components/layout/AdSlot";

export interface GuideDirectoryItem {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  category: "all" | "marketplaces" | "comparisons" | "pricing" | "payments";
  categoryLabel: string;
  type: "etsy" | "shopify" | "tiktok" | "margin" | "tax";
}

export const GUIDES_LIST: GuideDirectoryItem[] = [
  {
    slug: "how-much-does-etsy-take-from-a-25-dollar-sale",
    title: "How Much Does Etsy Take From a $25 Sale?",
    description:
      "Line-by-line US and international Etsy fee math ($2.83 on $25), shipping deductions, Offsite Ads tiers, and June 2026 regulatory rates.",
    readTime: "10 min read",
    category: "marketplaces",
    categoryLabel: "Marketplaces",
    type: "etsy",
  },
  {
    slug: "how-much-does-shopify-take-per-sale",
    title: "How Much Does Shopify Take Per Sale?",
    description:
      "Basic 2.9% + $0.30 processing rates ($1.75 on $50), avoiding the 2% third-party gateway surcharge, and Grow plan break-even math.",
    readTime: "9 min read",
    category: "marketplaces",
    categoryLabel: "Marketplaces",
    type: "shopify",
  },
  {
    slug: "tiktok-shop-fees-2026",
    title: "TikTok Shop Fees for Sellers 2026",
    description:
      "6% referral fee (5% electronics), 1.8% + $0.30 processing, creator affiliate margin examples, and refund administration fee rules.",
    readTime: "9 min read",
    category: "marketplaces",
    categoryLabel: "Marketplaces",
    type: "tiktok",
  },
  {
    slug: "how-to-calculate-etsy-fees-2026",
    title: "How to Calculate Etsy Fees in 2026 (Complete Seller Breakdown)",
    description:
      "Master Etsy listing renewals, 6.5% transaction fees, country-specific payment processing, regulatory operating fees, and Offsite Ads.",
    readTime: "8 min read",
    category: "marketplaces",
    categoryLabel: "Marketplaces",
    type: "etsy",
  },
  {
    slug: "etsy-vs-shopify-vs-tiktok-shop-comparison",
    title: "Etsy vs. Shopify vs. TikTok Shop: Which Platform Leaves Higher Margins?",
    description:
      "Head-to-head payout and margin comparison across all three channels, weighing per-order fees against customer acquisition costs.",
    readTime: "10 min read",
    category: "comparisons",
    categoryLabel: "Comparisons",
    type: "shopify",
  },
  {
    slug: "pod-pricing-strategy-offsite-ads",
    title: "Print-on-Demand Pricing Strategy: Avoiding Hidden Offsite Ads Losses",
    description:
      "How to price POD shirts, hoodies, and mugs using the 40% minimum gross margin rule so printing and ad cuts never erase profit.",
    readTime: "7 min read",
    category: "pricing",
    categoryLabel: "Pricing & Margins",
    type: "margin",
  },
  {
    slug: "pass-payment-processing-fees-to-clients",
    title: "How to Pass Payment Processing Fees to Clients Without Losing Deals",
    description:
      "The exact mathematical gross-up formula for freelancers and agencies to receive full target deposits after Stripe or PayPal fees.",
    readTime: "6 min read",
    category: "payments",
    categoryLabel: "Payments & Invoicing",
    type: "tax",
  },
  {
    slug: "etsy-regulatory-operating-fee-by-country-2026",
    title: "Etsy Regulatory Operating Fee by Country (2026 Rates & Math)",
    description:
      "June 2026 Etsy regulatory rates across UK (0.48%), France (1.14%), Italy (0.80%), Spain (0.88%), Canada, Hungary, Türkiye, and Vietnam.",
    readTime: "7 min read",
    category: "marketplaces",
    categoryLabel: "Marketplaces",
    type: "etsy",
  },
  {
    slug: "etsy-10000-offsite-ads-threshold-guide",
    title: "Etsy $10,000 Offsite Ads Threshold: Mandatory Lock-In Math",
    description:
      "How Etsy's 12% lifetime Offsite Ads lock-in works once your trailing 365-day sales cross $10,000, plus SKU repricing math.",
    readTime: "7 min read",
    category: "pricing",
    categoryLabel: "Pricing & Margins",
    type: "etsy",
  },
  {
    slug: "printify-vs-printful-profit-margin-2026",
    title: "Printify vs. Printful Profit Margins in 2026 (Real Unit Math)",
    description:
      "Head-to-head t-shirt and hoodie margin breakdown comparing Printify vs. Printful base costs on Etsy and Shopify.",
    readTime: "7 min read",
    category: "comparisons",
    categoryLabel: "Comparisons",
    type: "margin",
  },
  {
    slug: "tiktok-shop-refund-fee-and-return-losses-2026",
    title: "TikTok Shop Refund Fees & Return Margin Math for Sellers (2026)",
    description:
      "How TikTok's 20% refund administration fee (max $5/item) and non-refundable 1.8% + $0.30 processing affect return losses.",
    readTime: "6 min read",
    category: "marketplaces",
    categoryLabel: "Marketplaces",
    type: "tiktok",
  },
  {
    slug: "shopify-paypal-2-percent-transaction-fee-trap",
    title: "Shopify PayPal 2% Transaction Fee Trap & Plan Break-Even Math",
    description:
      "Why Shopify Basic charges an extra 2.0% on PayPal and Stripe orders (5.49% + $0.49 total) and when upgrading plans pays off.",
    readTime: "6 min read",
    category: "payments",
    categoryLabel: "Payments & Invoicing",
    type: "shopify",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Guides" },
  { id: "marketplaces", label: "Marketplace Fees" },
  { id: "comparisons", label: "Channel Comparisons" },
  { id: "pricing", label: "Pricing & Margins" },
  { id: "payments", label: "Payments & Invoicing" },
];

export function GuidesDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredGuides = useMemo(() => {
    return GUIDES_LIST.filter((guide) => {
      const matchesCategory =
        selectedCategory === "all" || guide.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        guide.title.toLowerCase().includes(q) ||
        guide.categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="w-full">
      {/* Search & Filter Toolbar */}
      <div className="mb-6 sm:mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-xl">
          <input
            type="text"
            aria-label="Search seller guides"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides by title, platform, or topic..."
            className="w-full h-11 sm:h-12 rounded-xl border border-zinc-200/90 bg-white pl-10 pr-9 text-xs sm:text-sm font-medium text-zinc-950 placeholder:text-zinc-500 focus:outline-hidden focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 shadow-xs transition-all"
          />
          <Search className="absolute left-3.5 top-3.5 size-4 sm:size-4.5 text-zinc-400 pointer-events-none" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 sm:top-3.5 text-zinc-400 hover:text-zinc-700 cursor-pointer p-0.5"
              aria-label="Clear search query"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Category Pills & Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "px-3.5 sm:px-4 py-2 min-h-11 flex items-center justify-center rounded-lg text-xs font-bold transition-all cursor-pointer select-none",
                    isActive
                      ? "bg-[#2b5cfd] text-white shadow-sm shadow-blue-500/25 ring-1 ring-[#1b3cb5]"
                      : "bg-white text-zinc-700 border border-zinc-200/90 hover:bg-zinc-50 hover:text-zinc-950 hover:border-zinc-300"
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-zinc-500 shrink-0">
            Showing <strong className="text-zinc-900 font-semibold">{filteredGuides.length}</strong> guides
          </span>
        </div>
      </div>

      {/* Section Heading for Directory */}
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 font-sans">
          2026 Seller Fee &amp; Margin Guides
        </h2>
      </div>

      {/* Clean Guides Cards Grid using High-Craft GuideCard */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5 sm:gap-5">
          {filteredGuides.map((guide) => (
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
      ) : (
        /* Empty State */
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center max-w-md mx-auto my-8">
          <div className="flex size-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 mx-auto mb-2.5">
            <Search className="size-5" />
          </div>
          <h3 className="text-sm font-bold text-zinc-950 mb-1">
            No guides found
          </h3>
          <p className="text-xs text-zinc-500 mb-3.5">
            No seller guides matched &quot;{searchQuery}&quot;. Try adjusting your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* High-Yield In-Content Ad Placement (CLS Safe) */}
      <div className="my-8 sm:my-10">
        <AdSlot position="in-content" />
      </div>

      {/* Editorial Methodology Summary for Index Context */}
      <section className="mt-10 rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 font-sans">
          How CalcDial Verifies 2026 Marketplace Fee Schedules
        </h2>
        <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
          Every guide in our library pairs real worked order examples ($25, $30, $50, and $100 checkouts) with direct interactive calculators. Our research desk audits official seller documentation from Etsy, Shopify, TikTok Shop, Stripe, and PayPal quarterly—including Etsy&apos;s June 2026 Regulatory Operating Fee revisions, Shopify&apos;s third-party gateway surcharges, and TikTok Shop&apos;s referral and creator affiliate commission rules.
        </p>
        <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
          Use the marketplace fee guides above to understand fixed-plus-percentage fee drag on low-ticket items, compare net payouts before switching sales channels, and apply the invoice gross-up formula when passing merchant card fees to B2B clients.
        </p>
      </section>
    </div>
  );
}
