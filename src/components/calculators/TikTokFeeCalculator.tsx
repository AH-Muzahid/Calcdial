"use client";

import { useState, useMemo } from "react";
import { calculateTikTokFees } from "@/lib/formulas/tiktok-fees";
import { TIKTOK_CATEGORY_PRESETS } from "@/data/fee-presets";
import { CustomSelect, CustomSelectOption } from "@/components/common/CustomSelect";
import { StickyResultBar } from "./StickyResultBar";
import { trackEvent } from "@/lib/analytics";
import { cn, formatMoney } from "@/lib/utils";
import {
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { PixelButton } from "@/components/ui/PixelButton";

interface TikTokFeeCalculatorProps {
  initialCategory?: string;
  isEmbed?: boolean;
}

const CATEGORY_NAMES: Record<string, string> = {
  beauty: "Beauty & Personal Care",
  apparel: "Apparel & Shoes",
  electronics: "Phones & Electronics",
  "home-garden": "Home & Kitchen",
  health: "Health & Supplements",
  toys: "Toys & Games",
  sports: "Sports & Outdoors",
  food: "Food & Beverage",
  pets: "Pet Supplies",
  accessories: "Fashion Accessories",
};

const categoryOptions: CustomSelectOption[] = TIKTOK_CATEGORY_PRESETS.map((p) => ({
  value: p.id,
  label: `${CATEGORY_NAMES[p.id] || p.id} (${p.fees.referralPct?.toFixed(1) ?? "6.0"}%)`,
}));

const CURRENCY_OPTIONS: CustomSelectOption[] = [
  { value: "usd", label: "USD ($) - United States" },
  { value: "gbp", label: "GBP (£) - United Kingdom" },
];

const PRESETS = [20, 30, 45, 60, 85, 120];
const AFFILIATE_PRESETS = [0, 10, 15, 20];

export function TikTokFeeCalculator({
  initialCategory = "beauty",
  isEmbed = false,
}: TikTokFeeCalculatorProps) {
  const [mode, setMode] = useState<"profit" | "target">("profit");
  const [currency, setCurrency] = useState<string>("usd");
  const currSymbol = currency === "gbp" ? "£" : "$";

  const [priceStr, setPriceStr] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search).get("price");
      if (p && !isNaN(parseFloat(p))) return parseFloat(p).toFixed(2);
    }
    return "30.00";
  });

  const [shippingChargedStr, setShippingChargedStr] = useState<string>("0.00");
  const [cogsStr, setCogsStr] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const c = new URLSearchParams(window.location.search).get("cost");
      if (c && !isNaN(parseFloat(c))) return parseFloat(c).toFixed(2);
    }
    return "8.50";
  });

  const [shippingCostStr, setShippingCostStr] = useState<string>("4.00");
  const [category, setCategory] = useState<string>(initialCategory.toLowerCase());
  const [includeAffiliate, setIncludeAffiliate] = useState<boolean>(true);
  const [affiliatePctStr, setAffiliatePctStr] = useState<string>("10");
  const [targetMarginStr, setTargetMarginStr] = useState<string>("35");

  const [showItemized, setShowItemized] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const salePrice = Math.max(0, parseFloat(priceStr) || 0);
  const shippingCharged = Math.max(0, parseFloat(shippingChargedStr) || 0);
  const cogs = Math.max(0, parseFloat(cogsStr) || 0);
  const shippingCost = Math.max(0, parseFloat(shippingCostStr) || 0);
  const affiliatePct = includeAffiliate ? Math.max(0, parseFloat(affiliatePctStr) || 0) : 0;
  const targetMargin = Math.max(0, parseFloat(targetMarginStr) || 0);

  const result = useMemo(() => {
    return calculateTikTokFees({
      salePrice,
      shippingCharged,
      cogs,
      shippingCost,
      category,
      creatorAffiliatePct: affiliatePct,
      targetMarginPct: mode === "target" ? targetMargin : undefined,
    });
  }, [salePrice, shippingCharged, cogs, shippingCost, category, affiliatePct, targetMargin, mode]);

  const recommendedPrice = result.targetPriceForMargin ?? result.breakEvenPrice;

  const reverseAnalysis = useMemo(() => {
    return calculateTikTokFees({
      salePrice: recommendedPrice,
      shippingCharged,
      cogs,
      shippingCost,
      category,
      creatorAffiliatePct: affiliatePct,
    });
  }, [recommendedPrice, shippingCharged, cogs, shippingCost, category, affiliatePct]);

  const handleReset = () => {
    setPriceStr("30.00");
    setShippingChargedStr("0.00");
    setCogsStr("8.50");
    setShippingCostStr("4.00");
    setCategory(initialCategory.toLowerCase());
    setIncludeAffiliate(true);
    setAffiliatePctStr("10");
    setTargetMarginStr("35");
  };

  // Proportions
  const grossRev = result.grossRevenue > 0 ? result.grossRevenue : Math.max(0.01, salePrice + shippingCharged);
  const profitWidth = Math.min(100, Math.max(0, (result.netProfit / grossRev) * 100));
  const feesWidth = Math.min(100, Math.max(0, (result.totalFees / grossRev) * 100));
  const costWidth = Math.min(100, Math.max(0, ((cogs + shippingCost) / grossRev) * 100));

  const handleCopySummary = () => {
    trackEvent({
      name: "result_copied",
      params: { tool_slug: "tiktok-shop-fee-calculator", method: "clipboard" },
    });

    const isStandard = mode === "profit";
    const text = isStandard
      ? `TikTok Shop Fee & Margin Summary (2026):
----------------------------------------
Sale Price:             ${formatMoney(salePrice, currSymbol)}
Buyer Shipping:         ${formatMoney(shippingCharged, currSymbol)}
Gross Revenue:          ${formatMoney(result.grossRevenue, currSymbol)}
----------------------------------------
Category:               ${CATEGORY_NAMES[category] || category}
TikTok Total Fees:      ${formatMoney(result.totalFees, currSymbol)}
Creator Affiliate Cut:  ${formatMoney(result.affiliateCommission, currSymbol)} (${affiliatePct}%)
Product COGS:           ${formatMoney(cogs, currSymbol)}
Carrier Postage:        ${formatMoney(shippingCost, currSymbol)}
----------------------------------------
TikTok Bank Payout:     ${formatMoney(result.netPayout, currSymbol)}
REAL NET PROFIT:        ${formatMoney(result.netProfit, currSymbol)} (${result.netMarginPct.toFixed(1)}% margin)
Break-Even Floor Price: ${formatMoney(result.breakEvenPrice, currSymbol)}
----------------------------------------
Calculated via CalcDial (https://calcdial.com/tools/tiktok-shop-fee-calculator)`
      : `TikTok Shop Target Price Finder (2026):
----------------------------------------
Target Margin:          ${targetMargin}%
Recommended Price:      ${formatMoney(recommendedPrice, currSymbol)}
Estimated Net Profit:   ${formatMoney(reverseAnalysis.netProfit, currSymbol)} (${reverseAnalysis.netMarginPct.toFixed(1)}% margin)
TikTok Bank Payout:     ${formatMoney(reverseAnalysis.netPayout, currSymbol)}
Total Platform Fees:    ${formatMoney(reverseAnalysis.totalFees, currSymbol)}
Total Direct Costs:     ${formatMoney(cogs + shippingCost, currSymbol)}
----------------------------------------
Calculated via CalcDial (https://calcdial.com/tools/tiktok-shop-fee-calculator)`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Single Outer Calculator Shell — Flat, Zero Card-in-Card Nesting */}
      <div className="rounded-xl border border-zinc-200/80 bg-white p-4 sm:p-6 shadow-xs">
        {/* Top Control Bar: Mode Switcher & Currency */}
        <div className="flex flex-wrap items-center justify-between pb-4 mb-5 border-b border-zinc-200/70 gap-3">
          <div className="inline-flex rounded-lg bg-zinc-100 p-1 text-xs font-sans font-semibold">
            <button
              type="button"
              onClick={() => setMode("profit")}
              className={cn(
                "min-h-10 px-3.5 py-2 rounded-md transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5",
                mode === "profit"
                  ? "bg-white text-blue-700 font-semibold shadow-2xs ring-1 ring-zinc-200/80"
                  : "text-zinc-600 hover:text-zinc-950"
              )}
            >
              Standard Profit
            </button>
            <button
              type="button"
              onClick={() => setMode("target")}
              className={cn(
                "min-h-10 px-3.5 py-2 rounded-md transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5",
                mode === "target"
                  ? "bg-white text-blue-700 font-semibold shadow-2xs ring-1 ring-zinc-200/80"
                  : "text-zinc-600 hover:text-zinc-950"
              )}
            >
              Target Price Finder
            </button>
          </div>

          <div className="w-full sm:w-52 md:w-56">
            <CustomSelect
              value={currency}
              options={CURRENCY_OPTIONS}
              onChange={(val) => setCurrency(val)}
            />
          </div>
        </div>

        {/* 2-Column Responsive Layout: Flat Inputs (Left) | Tonal Summary (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* ========================================================= */}
          {/* LEFT PANE: Pricing & Product Cost Inputs (Zero Outer Box) */}
          {/* ========================================================= */}
          <div className="flex flex-col justify-between pb-5 lg:pb-0 border-b lg:border-b-0 lg:pr-6 lg:border-r border-zinc-200/70">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  {mode === "profit" ? "Pricing & Direct Costs" : "Target Margin Goal"}
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="size-10 min-h-10 min-w-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
                  title="Reset to defaults"
                  aria-label="Reset to defaults"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>

              {mode === "profit" ? (
                <>
                  {/* 2-Column Row: Sale Price & Item Cost (1 col on mobile, 2 cols on sm+) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="tiktok-sale-price" className="text-xs font-bold text-zinc-900 block mb-1">
                        Sale Price
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">{currSymbol}</span>
                        <input
                          id="tiktok-sale-price"
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={priceStr}
                          onChange={(e) => setPriceStr(e.target.value)}
                          onBlur={() => {
                            const num = parseFloat(priceStr);
                            if (!isNaN(num) && num >= 0) setPriceStr(num.toFixed(2));
                            else if (!priceStr) setPriceStr("0.00");
                          }}
                          placeholder="0.00"
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tiktok-cogs" className="text-xs font-bold text-zinc-900 block mb-1">
                        Item Cost (COGS)
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">{currSymbol}</span>
                        <input
                          id="tiktok-cogs"
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={cogsStr}
                          onChange={(e) => setCogsStr(e.target.value)}
                          onBlur={() => {
                            const num = parseFloat(cogsStr);
                            if (!isNaN(num) && num >= 0) setCogsStr(num.toFixed(2));
                            else if (!cogsStr) setCogsStr("0.00");
                          }}
                          placeholder="0.00"
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Presets — Responsive wrap so no pill clips on 375px mobile */}
                  <div className="flex flex-wrap items-center gap-1.5 py-0.5">
                    {PRESETS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriceStr(p.toFixed(2))}
                        className={cn(
                          "px-3 py-1.5 min-h-10 min-w-11 rounded-lg border text-xs font-mono transition-colors cursor-pointer flex items-center justify-center",
                          salePrice === p
                            ? "border-blue-500/50 bg-blue-50 text-blue-700 font-semibold ring-1 ring-blue-500/20"
                            : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 font-medium"
                        )}
                      >
                        {currSymbol}{p}
                      </button>
                    ))}
                  </div>

                  {/* 2-Column Row: Shipping Charged & Carrier Postage (1 col on mobile, 2 cols on sm+) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label htmlFor="tiktok-shipping-charged" className="text-xs font-bold text-zinc-900 block mb-1">
                        Buyer Shipping Fee
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">{currSymbol}</span>
                        <input
                          id="tiktok-shipping-charged"
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={shippingChargedStr}
                          onChange={(e) => setShippingChargedStr(e.target.value)}
                          placeholder="0.00"
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tiktok-shipping-cost" className="text-xs font-bold text-zinc-900 block mb-1">
                        Carrier Cost Paid
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">{currSymbol}</span>
                        <input
                          id="tiktok-shipping-cost"
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={shippingCostStr}
                          onChange={(e) => setShippingCostStr(e.target.value)}
                          placeholder="0.00"
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                /* Target Margin Mode */
                <div className="space-y-3.5">
                  <div className="space-y-2">
                    <label htmlFor="tiktok-target-margin" className="text-xs font-bold text-zinc-900 block">Desired Net Margin Goal</label>
                    <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-zinc-950 focus-within:ring-1 focus-within:ring-zinc-950">
                      <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">%</span>
                      <input
                        id="tiktok-target-margin"
                        type="number"
                        inputMode="decimal"
                        min={1}
                        max={95}
                        value={targetMarginStr}
                        onChange={(e) => setTargetMarginStr(e.target.value)}
                        placeholder="35"
                        className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  {/* 2-Column Row: Cost Inputs (1 col on mobile, 2 cols on sm+) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="tiktok-rev-cogs" className="text-xs font-bold text-zinc-900 block mb-1">Item Cost (COGS)</label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">{currSymbol}</span>
                        <input
                          id="tiktok-rev-cogs"
                          type="number"
                          inputMode="decimal"
                          value={cogsStr}
                          onChange={(e) => setCogsStr(e.target.value)}
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="tiktok-rev-shipping" className="text-xs font-bold text-zinc-900 block mb-1">Carrier Postage</label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">{currSymbol}</span>
                        <input
                          id="tiktok-rev-shipping"
                          type="number"
                          inputMode="decimal"
                          value={shippingCostStr}
                          onChange={(e) => setShippingCostStr(e.target.value)}
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Category Selector */}
              <div className="flex flex-col gap-1 pt-1">
                <label className="text-xs font-bold text-zinc-900">Product Category</label>
                <CustomSelect
                  value={category}
                  options={categoryOptions}
                  onChange={(val) => setCategory(val)}
                />
              </div>

              {/* Creator Affiliate Flat Row */}
              <div className="pt-3 border-t border-zinc-100 space-y-2.5">
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeAffiliate}
                  aria-label="Include Creator Affiliate Commission"
                  onClick={() => setIncludeAffiliate(!includeAffiliate)}
                  className="w-full min-h-11 py-1 text-left flex items-center justify-between gap-3 cursor-pointer rounded-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-zinc-900 block truncate">
                      Include Creator Affiliate Commission
                    </span>
                    <span className="text-xs text-zinc-500 font-sans block truncate">
                      TikTok Creator Marketplace cut
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out",
                      includeAffiliate ? "bg-blue-600" : "bg-zinc-200"
                    )}
                  >
                    <span
                      className={cn(
                        "pointer-events-none inline-block size-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out",
                        includeAffiliate ? "translate-x-4" : "translate-x-0"
                      )}
                    />
                  </span>
                </button>

                {/* Affiliate % options if active */}
                {includeAffiliate && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                    <span className="text-zinc-600 font-medium">Affiliate Rate:</span>
                    <div className="flex items-center gap-1.5">
                      {AFFILIATE_PRESETS.map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setAffiliatePctStr(pct.toString())}
                          className={cn(
                            "min-h-9 min-w-10 px-2.5 py-1.5 text-xs font-mono font-semibold rounded-lg border cursor-pointer flex items-center justify-center transition-colors",
                            affiliatePct === pct
                              ? "border-blue-500/50 bg-blue-50 text-blue-700 ring-1 ring-blue-500/20"
                              : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                          )}
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT PANE: Live Results Tonal Panel (No Double Borders)  */}
          {/* ========================================================= */}
          <div className="flex flex-col justify-between rounded-xl bg-zinc-50/80 p-4 sm:p-5">
            {mode === "profit" ? (
              <div>
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-zinc-200/70">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Net Profit (after costs)
                  </span>
                  <span
                    className={cn(
                      "text-xs font-mono font-bold",
                      result.netProfit >= 0 ? "text-emerald-700" : "text-rose-600"
                    )}
                  >
                    {result.netMarginPct.toFixed(1)}% margin
                  </span>
                </div>

                {/* Big Profit Hero Metric */}
                <div>
                  <div
                    className={cn(
                      "text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight tabular-nums",
                      result.netProfit >= 0 ? "text-emerald-600" : "text-rose-600"
                    )}
                  >
                    {formatMoney(result.netProfit, currSymbol)}
                  </div>
                  <span className="text-[11px] text-zinc-500 font-sans block mt-0.5 tabular-nums">
                    Est. Bank Deposit (before product costs): {formatMoney(result.netPayout, currSymbol)}
                  </span>
                </div>

                {/* 3-Color Segmented Ratio Bar */}
                <div className="mt-3.5 mb-3">
                  <div className="h-2 w-full rounded-full bg-zinc-200/80 overflow-hidden flex">
                    <div
                      style={{ width: `${profitWidth}%` }}
                      className="bg-emerald-500 h-full transition-all duration-300"
                      title="Net Profit"
                    />
                    <div
                      style={{ width: `${feesWidth}%` }}
                      className="bg-rose-500 h-full transition-all duration-300"
                      title="Platform Fees & Affiliate"
                    />
                    <div
                      style={{ width: `${costWidth}%` }}
                      className="bg-zinc-400 h-full transition-all duration-300"
                      title="Item Landed Cost & Shipping"
                    />
                  </div>

                  {/* Micro Legend */}
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-1.5 font-sans">
                    <span className="flex items-center gap-1 font-medium">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Profit ({result.netMarginPct.toFixed(0)}%)
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <span className="size-1.5 rounded-full bg-rose-500" />
                      Fees ({((result.totalFees / grossRev) * 100).toFixed(0)}%)
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <span className="size-1.5 rounded-full bg-zinc-400" />
                      Direct Costs ({grossRev > 0 ? ((result.totalProductCosts / grossRev) * 100).toFixed(0) : "0"}%)
                    </span>
                  </div>
                </div>

                {/* Clean Tabular Line Item Breakdown */}
                <div className="space-y-1.5 text-xs font-sans py-2.5 border-t border-zinc-200/70">
                  <div className="flex justify-between text-zinc-600">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-zinc-400" />
                      Gross Revenue:
                    </span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {formatMoney(result.grossRevenue, currSymbol)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-rose-500" />
                      TikTok Platform Fees ({result.referralRatePct}% + 1.8% + {currSymbol}0.30):
                    </span>
                    <span className="font-mono font-semibold text-rose-600 tabular-nums">
                      -{formatMoney(result.referralFee + result.paymentProcessingFee, currSymbol)}
                    </span>
                  </div>
                  {includeAffiliate && result.affiliateCommission > 0 && (
                    <div className="flex justify-between text-zinc-600">
                      <span className="flex items-center gap-1.5">
                        <span className="size-1.5 rounded-full bg-rose-400" />
                        Creator Commission ({affiliatePct}%):
                      </span>
                      <span className="font-mono font-semibold text-rose-600 tabular-nums">
                        -{formatMoney(result.affiliateCommission, currSymbol)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-700 font-semibold pt-1 border-t border-zinc-200/50">
                    <span>Total Platform &amp; Creator Fees:</span>
                    <span className="font-mono font-bold text-rose-600 tabular-nums">
                      -{formatMoney(result.totalFees, currSymbol)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-zinc-400" />
                      Direct Product &amp; Shipping Costs:
                    </span>
                    <span className="font-mono font-semibold text-zinc-700 tabular-nums">
                      -{formatMoney(result.totalProductCosts, currSymbol)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600 pt-1 border-t border-zinc-200/50">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-zinc-400" />
                      Break-Even Floor Price:
                    </span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {formatMoney(result.breakEvenPrice, currSymbol)}
                    </span>
                  </div>
                </div>

                {/* Collapsible Itemized Fee Details */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowItemized(!showItemized)}
                    className="w-full min-h-11 flex items-center justify-between px-4 py-2 text-xs font-semibold text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer border-t border-zinc-200/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
                  >
                    <span>Itemized Fee Breakdown</span>
                    {showItemized ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                  </button>

                  {showItemized && (
                    <div className="mt-1 divide-y divide-zinc-200/50 text-xs font-mono space-y-0.5 animate-in fade-in duration-150">
                      <div className="flex justify-between py-1.5 text-zinc-600">
                        <span>Referral Fee ({result.referralRatePct}%)</span>
                        <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(result.referralFee, currSymbol)}</span>
                      </div>
                      <div className="flex justify-between py-1.5 text-zinc-600">
                        <span>Payment Processing (1.8% + {currSymbol}0.30)</span>
                        <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(result.paymentProcessingFee, currSymbol)}</span>
                      </div>
                      <div className="flex justify-between py-1.5 text-zinc-600">
                        <span>Product Landed Cost</span>
                        <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(cogs, currSymbol)}</span>
                      </div>
                      <div className="flex justify-between py-1.5 text-zinc-600">
                        <span>Carrier Postage</span>
                        <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(shippingCost, currSymbol)}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Reverse Target Margin Result */
              <div>
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-zinc-200/70">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Recommended Retail Price
                  </span>
                  <span className="text-xs font-mono font-bold text-zinc-900">
                    Target {reverseAnalysis.netMarginPct.toFixed(1)}% margin
                  </span>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight text-zinc-950 tabular-nums">
                    {formatMoney(recommendedPrice, currSymbol)}
                  </div>
                  <span className="text-[11px] text-zinc-500 font-sans block mt-0.5 tabular-nums">
                    Est. net profit: {formatMoney(reverseAnalysis.netProfit, currSymbol)}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs font-sans py-2.5 my-3 border-y border-zinc-200/70">
                  <div className="flex justify-between text-zinc-600">
                    <span>TikTok Platform Fees:</span>
                    <span className="font-mono font-semibold text-rose-600 tabular-nums">-{formatMoney(reverseAnalysis.totalFees, currSymbol)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>TikTok Deposit:</span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">{formatMoney(reverseAnalysis.netPayout, currSymbol)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Total Direct Costs:</span>
                    <span className="font-mono font-semibold text-zinc-700 tabular-nums">-{formatMoney(cogs + shippingCost, currSymbol)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPriceStr(recommendedPrice.toFixed(2));
                    setMode("profit");
                  }}
                  className="w-full py-2.5 px-4 min-h-11 rounded-xl border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 text-xs font-semibold font-sans flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Apply {formatMoney(recommendedPrice, currSymbol)} to Standard View</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            )}

            {/* Pixel Button Action for Copy Summary (min 44px ergonomics) */}
            <div className="mt-4 pt-3 border-t border-zinc-200/70">
              <PixelButton
                type="button"
                onClick={handleCopySummary}
                className="w-full min-h-11 h-11 px-4 text-xs font-semibold font-sans justify-center"
              >
                {copiedSummary ? (
                  <span className="flex items-center gap-1.5 text-emerald-200">
                    <Check className="size-4 text-emerald-300" />
                    Summary Copied to Clipboard!
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Copy className="size-3.5" />
                    Copy Calculation Breakdown
                  </span>
                )}
              </PixelButton>
            </div>
          </div>
        </div>
      </div>

      {/* Persistent Mobile Bottom Bar */}
      {!isEmbed && (
        <StickyResultBar
          label={mode === "profit" ? "Net Profit" : "Target Price"}
          value={mode === "profit" ? result.netProfit : recommendedPrice}
          subLabel={mode === "profit" ? "Margin" : "Est. Profit"}
          subValue={mode === "profit" ? result.netMarginPct : undefined}
          productCost={cogs + shippingCost}
          totalFees={mode === "profit" ? result.totalFees : reverseAnalysis.totalFees}
          payout={mode === "profit" ? result.netPayout : reverseAnalysis.netPayout}
          breakEven={mode === "profit" ? result.breakEvenPrice : recommendedPrice}
          currencySymbol={currSymbol}
          itemizedFees={[
            { label: `Referral Fee (${result.referralRatePct}%)`, amount: result.referralFee },
            { label: `Payment Processing (1.8% + ${currSymbol}0.30)`, amount: result.paymentProcessingFee },
            ...(result.affiliateCommission > 0 ? [{ label: `Creator Commission (${affiliatePct}%)`, amount: result.affiliateCommission }] : []),
            { label: "Product Landed Cost (COGS)", amount: cogs },
            { label: "Carrier Shipping", amount: shippingCost },
          ]}
        />
      )}
    </div>
  );
}
