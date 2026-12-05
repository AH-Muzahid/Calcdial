"use client";

import { useState, useMemo, useEffect } from "react";
import { calculateEbayFees, EbayStoreTier } from "@/lib/formulas/ebay-fees";
import { StickyResultBar } from "./StickyResultBar";
import { CustomSelect, CustomSelectOption } from "@/components/common/CustomSelect";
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

interface EbayFeeCalculatorProps {
  initialCategory?: string;
  isEmbed?: boolean;
}

const CATEGORY_OPTIONS: CustomSelectOption[] = [
  { value: "general", label: "Most Categories (13.6% | 12.7% Store)" },
  { value: "electronics", label: "Electronics & Computers (13.6% | 9.35% Store)" },
  { value: "clothing", label: "Clothing & Accessories (13.6% | 12.7% Store)" },
  { value: "sneakers", label: "Sneakers / Athletic Shoes (8% $150+ | 13.6% <$150)" },
  { value: "trading-cards", label: "Trading Cards & CCG (13.25%)" },
  { value: "jewelry", label: "Fine Jewelry (15% <=$5k | 9% over)" },
  { value: "watches", label: "Watches (15% <=$1k | 6.5% | 3%)" },
  { value: "books-media", label: "Books, Movies & Music (15.3%)" },
  { value: "guitars", label: "Guitars & Basses (6.7%)" },
  { value: "home-garden", label: "Home & Garden (13.6% | 12.7% Store)" },
];

const STORE_OPTIONS: CustomSelectOption[] = [
  { value: "none", label: "No Store (Standard Rates)" },
  { value: "starter", label: "Starter Store (No FVF Discount)" },
  { value: "store", label: "Basic / Premium / Anchor Store" },
];

const PRESETS = [20, 35, 50, 100, 150, 250];
const PROMOTED_PRESETS = [0, 2, 5, 10, 15];

export function EbayFeeCalculator({
  initialCategory = "general",
  isEmbed = false,
}: EbayFeeCalculatorProps) {
  const [calcMode, setCalcMode] = useState<"standard" | "reverse">("standard");
  const [category, setCategory] = useState<string>(initialCategory.toLowerCase());
  const [storeTier, setStoreTier] = useState<EbayStoreTier>("none");

  const [priceStr, setPriceStr] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search).get("price");
      if (p && !isNaN(parseFloat(p))) return parseFloat(p).toFixed(2);
    }
    return "50.00";
  });
  const [costStr, setCostStr] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const c = new URLSearchParams(window.location.search).get("cost");
      if (c && !isNaN(parseFloat(c))) return parseFloat(c).toFixed(2);
    }
    return "15.00";
  });
  const [shippingChargedStr, setShippingChargedStr] = useState<string>("0.00");
  const [shippingCostStr, setShippingCostStr] = useState<string>("5.50");
  const [promotedPctStr, setPromotedPctStr] = useState<string>("0");
  const [topRatedPlus, setTopRatedPlus] = useState<boolean>(false);
  const [salesTaxPctStr, setSalesTaxPctStr] = useState<string>("0");

  const [targetType, setTargetType] = useState<"dollar" | "margin">("dollar");
  const [targetValStr, setTargetValStr] = useState<string>("20.00");

  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [showItemized, setShowItemized] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const salePrice = Math.max(0, parseFloat(priceStr) || 0);
  const itemCost = Math.max(0, parseFloat(costStr) || 0);
  const shippingCharged = Math.max(0, parseFloat(shippingChargedStr) || 0);
  const shippingCost = Math.max(0, parseFloat(shippingCostStr) || 0);
  const promotedListingPct = Math.min(100, Math.max(0, parseFloat(promotedPctStr) || 0));
  const salesTaxPct = Math.max(0, parseFloat(salesTaxPctStr) || 0);
  const targetVal = Math.max(0, parseFloat(targetValStr) || 0);

  useEffect(() => {
    if (typeof window === "undefined" || isEmbed) return;
    const params = new URLSearchParams(window.location.search);
    if (salePrice > 0 && salePrice !== 50) params.set("price", salePrice.toFixed(2));
    else params.delete("price");
    if (itemCost > 0 && itemCost !== 15) params.set("cost", itemCost.toFixed(2));
    else params.delete("cost");
    if (category !== initialCategory.toLowerCase()) params.set("cat", category);
    else params.delete("cat");

    const newQuery = params.toString();
    const newUrl = `${window.location.pathname}${newQuery ? `?${newQuery}` : ""}`;
    window.history.replaceState(null, "", newUrl);
  }, [salePrice, itemCost, category, initialCategory, isEmbed]);

  const result = useMemo(() => {
    return calculateEbayFees({
      salePrice,
      shippingCharged,
      category,
      storeTier,
      promotedListingPct,
      topRatedPlus,
      salesTaxPct,
      itemCost,
      shippingCost,
      targetProfitDollar: calcMode === "reverse" && targetType === "dollar" ? targetVal : undefined,
      targetMarginPct: calcMode === "reverse" && targetType === "margin" ? targetVal : undefined,
    });
  }, [
    salePrice,
    shippingCharged,
    category,
    storeTier,
    promotedListingPct,
    topRatedPlus,
    salesTaxPct,
    itemCost,
    shippingCost,
    calcMode,
    targetType,
    targetVal,
  ]);

  const recommendedPrice = result.targetPriceForGoal ?? result.breakEvenPrice;

  const reverseAnalysis = useMemo(() => {
    return calculateEbayFees({
      salePrice: recommendedPrice,
      shippingCharged,
      category,
      storeTier,
      promotedListingPct,
      topRatedPlus,
      salesTaxPct,
      itemCost,
      shippingCost,
    });
  }, [
    recommendedPrice,
    shippingCharged,
    category,
    storeTier,
    promotedListingPct,
    topRatedPlus,
    salesTaxPct,
    itemCost,
    shippingCost,
  ]);

  const handleCopySummary = () => {
    trackEvent({
      name: "result_copied",
      params: { tool_slug: "ebay-fee-calculator", method: "clipboard" },
    });

    const isStandard = calcMode === "standard";
    const text = isStandard
      ? `eBay Seller Fee & Profit Breakdown (2026):
----------------------------------------
Sale Price:              ${formatMoney(salePrice, "$")}
Buyer Shipping:          ${formatMoney(shippingCharged, "$")}
Gross Revenue:           ${formatMoney(result.grossRevenue, "$")}
----------------------------------------
Final Value Fee:         -${formatMoney(result.finalValueFee, "$")} (${result.appliedFvfRatePct}% + ${formatMoney(result.perOrderFee, "$")})
Promoted Listings:       -${formatMoney(result.promotedListingsFee, "$")} (${promotedListingPct}%)
Total eBay Fees:         -${formatMoney(result.totalFees, "$")} (${result.effectiveFeePct.toFixed(1)}%)
----------------------------------------
Product Cost (COGS):     -${formatMoney(itemCost, "$")}
Carrier Postage Paid:    -${formatMoney(shippingCost, "$")}
----------------------------------------
eBay Bank Payout:        ${formatMoney(result.ebayPayout, "$")}
NET PROFIT:              ${formatMoney(result.netProfit, "$")} (${result.netMarginPct.toFixed(1)}% margin)
Break-Even Price:        ${formatMoney(result.breakEvenPrice, "$")}
----------------------------------------
Calculated via CalcDial (https://calcdial.com/tools/ebay-fee-calculator)`
      : `eBay Target Listing Price (2026):
----------------------------------------
Goal:                    ${targetType === "dollar" ? `${formatMoney(targetVal, "$")} Net Profit` : `${targetVal}% Profit Margin`}
Recommended Price:       ${formatMoney(recommendedPrice, "$")}
Estimated Net Profit:    ${formatMoney(reverseAnalysis.netProfit, "$")} (${reverseAnalysis.netMarginPct.toFixed(1)}% margin)
Estimated eBay Fees:     -${formatMoney(reverseAnalysis.totalFees, "$")}
Total Product Costs:     -${formatMoney(itemCost + shippingCost, "$")}
----------------------------------------
Calculated via CalcDial (https://calcdial.com/tools/ebay-fee-calculator)`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleReset = () => {
    setPriceStr("50.00");
    setCostStr("15.00");
    setShippingChargedStr("0.00");
    setShippingCostStr("5.50");
    setPromotedPctStr("0");
    setTopRatedPlus(false);
    setSalesTaxPctStr("0");
    setStoreTier("none");
    setCategory(initialCategory.toLowerCase());
    setTargetValStr("20.00");
  };

  const totalBar = Math.max(0.01, result.grossRevenue);
  const profitWidth = Math.min(100, Math.max(0, (result.netProfit / totalBar) * 100));
  const feesWidth = Math.min(100, Math.max(0, (result.totalFees / totalBar) * 100));
  const costWidth = Math.min(100, Math.max(0, (result.totalProductCosts / totalBar) * 100));

  return (
    <div className="w-full">
      {/* Single Outer Calculator Shell — Flat, Zero Card-in-Card Nesting */}
      <div className="rounded-xl border border-zinc-200/80 bg-white p-4 sm:p-6 shadow-xs">
        {/* Top Control Bar: Mode Switcher & Category */}
        <div className="flex flex-wrap items-center justify-between pb-4 mb-5 border-b border-zinc-200/70 gap-3">
          <div className="inline-flex rounded-lg bg-zinc-100 p-1 text-xs font-sans font-semibold">
            <button
              type="button"
              onClick={() => setCalcMode("standard")}
              className={cn(
                "min-h-10 px-3.5 py-2 rounded-md transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5",
                calcMode === "standard"
                  ? "bg-white text-blue-700 font-semibold shadow-2xs ring-1 ring-zinc-200/80"
                  : "text-zinc-600 hover:text-zinc-950"
              )}
            >
              Standard Profit
            </button>
            <button
              type="button"
              onClick={() => setCalcMode("reverse")}
              className={cn(
                "min-h-10 px-3.5 py-2 rounded-md transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5",
                calcMode === "reverse"
                  ? "bg-white text-blue-700 font-semibold shadow-2xs ring-1 ring-zinc-200/80"
                  : "text-zinc-600 hover:text-zinc-950"
              )}
            >
              Target Listing Price
            </button>
          </div>

          <div className="w-full sm:w-64">
            <CustomSelect
              value={category}
              options={CATEGORY_OPTIONS}
              onChange={(val) => setCategory(val)}
            />
          </div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* LEFT PANE: Pricing & Cost Inputs */}
          <div className="flex flex-col justify-between pb-5 lg:pb-0 border-b lg:border-b-0 lg:pr-6 lg:border-r border-zinc-200/70">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  {calcMode === "standard" ? "Pricing & Cost Inputs" : "Target Goal Inputs"}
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

              {calcMode === "standard" ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="ebay-sale-price" className="text-xs font-bold text-zinc-900 block mb-1">
                        Sale Price
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">$</span>
                        <input
                          id="ebay-sale-price"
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
                      <label htmlFor="ebay-item-cost" className="text-xs font-bold text-zinc-900 block mb-1">
                        Item Cost (COGS)
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">$</span>
                        <input
                          id="ebay-item-cost"
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="any"
                          value={costStr}
                          onChange={(e) => setCostStr(e.target.value)}
                          onBlur={() => {
                            const num = parseFloat(costStr);
                            if (!isNaN(num) && num >= 0) setCostStr(num.toFixed(2));
                            else if (!costStr) setCostStr("0.00");
                          }}
                          placeholder="0.00"
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Quick Price Presets */}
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
                        ${p}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label htmlFor="ebay-shipping-charged" className="text-xs font-bold text-zinc-900 block mb-1">
                        Buyer Shipping Paid
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">$</span>
                        <input
                          id="ebay-shipping-charged"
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
                      <label htmlFor="ebay-shipping-cost" className="text-xs font-bold text-zinc-900 block mb-1">
                        Carrier Cost Paid
                      </label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">$</span>
                        <input
                          id="ebay-shipping-cost"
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
                <div className="space-y-3.5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-zinc-900">Target Profit Metric</span>
                      <div className="inline-flex rounded-lg bg-zinc-100 p-0.5 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => setTargetType("dollar")}
                          className={cn(
                            "min-h-9 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer",
                            targetType === "dollar"
                              ? "bg-white text-blue-700 shadow-2xs ring-1 ring-zinc-200/80 font-semibold"
                              : "text-zinc-600 hover:text-zinc-950"
                          )}
                        >
                          Net Profit ($)
                        </button>
                        <button
                          type="button"
                          onClick={() => setTargetType("margin")}
                          className={cn(
                            "min-h-9 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer",
                            targetType === "margin"
                              ? "bg-white text-blue-700 shadow-2xs ring-1 ring-zinc-200/80 font-semibold"
                              : "text-zinc-600 hover:text-zinc-950"
                          )}
                        >
                          Margin (%)
                        </button>
                      </div>
                    </div>

                    <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-zinc-950 focus-within:ring-1 focus-within:ring-zinc-950">
                      <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">
                        {targetType === "dollar" ? "$" : "%"}
                      </span>
                      <input
                        id="ebay-target-value"
                        aria-label={targetType === "dollar" ? "Target Net Profit" : "Target Profit Margin Percentage"}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="any"
                        value={targetValStr}
                        onChange={(e) => setTargetValStr(e.target.value)}
                        placeholder={targetType === "dollar" ? "20.00" : "30"}
                        className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="ebay-rev-cost" className="text-xs font-bold text-zinc-900 block mb-1">Item Cost (COGS)</label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">$</span>
                        <input
                          id="ebay-rev-cost"
                          type="number"
                          inputMode="decimal"
                          value={costStr}
                          onChange={(e) => setCostStr(e.target.value)}
                          className="h-full w-full bg-transparent font-mono font-bold text-sm text-zinc-950 focus:outline-hidden"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="ebay-rev-shipping" className="text-xs font-bold text-zinc-900 block mb-1">Carrier Cost Paid</label>
                      <div className="relative flex items-center h-11 rounded-lg border border-zinc-300 bg-white px-2.5 transition-colors focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="text-xs font-mono font-bold text-zinc-500 select-none mr-1">$</span>
                        <input
                          id="ebay-rev-shipping"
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

              {/* Store Tier & Promoted Listings */}
              <div className="space-y-3 pt-3 border-t border-zinc-100">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-zinc-900">eBay Store Subscription</label>
                  <CustomSelect
                    value={storeTier}
                    options={STORE_OPTIONS}
                    onChange={(val) => setStoreTier(val as EbayStoreTier)}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-900">Promoted Listings Ad Rate (%)</span>
                    <span className="font-mono font-semibold text-zinc-600">{promotedListingPct}%</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {PROMOTED_PRESETS.map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setPromotedPctStr(pct.toString())}
                        className={cn(
                          "min-h-9 min-w-10 px-2.5 py-1.5 text-xs font-mono font-semibold rounded-lg border cursor-pointer flex items-center justify-center transition-colors",
                          promotedListingPct === pct
                            ? "border-blue-500/50 bg-blue-50 text-blue-700 ring-1 ring-blue-500/20"
                            : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                        )}
                      >
                        {pct === 0 ? "Off (0%)" : `${pct}%`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Top Rated Plus Toggle */}
                <div className="pt-2 border-t border-zinc-100">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={topRatedPlus}
                    aria-label="Top Rated Plus Seller (-10% Variable FVF)"
                    onClick={() => setTopRatedPlus(!topRatedPlus)}
                    className="w-full min-h-11 py-1 text-left flex items-center justify-between gap-3 cursor-pointer rounded-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-zinc-900 block truncate">
                        Top Rated Plus Seller (-10% Variable FVF)
                      </span>
                      <span className="text-xs text-zinc-500 font-sans block truncate">
                        1-day handling &amp; 30-day free returns
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out",
                        topRatedPlus ? "bg-blue-600" : "bg-zinc-200"
                      )}
                    >
                      <span
                        className={cn(
                          "pointer-events-none inline-block size-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out",
                          topRatedPlus ? "translate-x-4" : "translate-x-0"
                        )}
                      />
                    </span>
                  </button>
                </div>

                {/* Advanced Tax Option */}
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full min-h-10 flex items-center justify-between pt-2 border-t border-zinc-100 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors cursor-pointer"
                >
                  <span>{showAdvanced ? "Hide Sales Tax Fee Base Option" : "More Options (Buyer Sales Tax Fee Base)"}</span>
                  {showAdvanced ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                </button>

                {showAdvanced && (
                  <div className="flex items-center justify-between text-xs pt-1 min-h-11">
                    <div>
                      <label htmlFor="ebay-sales-tax" className="font-semibold text-zinc-900 block">Buyer State Sales Tax (%)</label>
                      <span className="text-xs text-zinc-500">eBay charges FVF % on tax too</span>
                    </div>
                    <div className="relative flex items-center w-24 h-10 rounded-lg border border-zinc-300 bg-white px-2.5">
                      <input
                        id="ebay-sales-tax"
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={20}
                        step="0.5"
                        value={salesTaxPctStr}
                        onChange={(e) => setSalesTaxPctStr(e.target.value)}
                        className="h-full w-full bg-transparent font-mono font-bold text-xs text-zinc-950 focus:outline-hidden"
                      />
                      <span className="text-xs font-mono font-bold text-zinc-500 ml-1">%</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT PANE: Live Results Tonal Panel */}
          <div className="flex flex-col justify-between rounded-xl bg-zinc-50/80 p-4 sm:p-5">
            {calcMode === "standard" ? (
              <div>
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-zinc-200/70">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Net Take-Home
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

                <div>
                  <div
                    className={cn(
                      "text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight tabular-nums",
                      result.netProfit >= 0 ? "text-emerald-600" : "text-rose-600"
                    )}
                  >
                    {formatMoney(result.netProfit, "$")}
                  </div>
                  <span className="text-[11px] text-zinc-500 font-sans block mt-0.5 tabular-nums">
                    Est. bank payout after eBay fees: {formatMoney(result.ebayPayout, "$")}
                  </span>
                </div>

                {/* 3-Color Ratio Bar */}
                <div className="mt-3.5 mb-3">
                  <div className="h-2 w-full rounded-full bg-zinc-200/80 overflow-hidden flex">
                    <div style={{ width: `${profitWidth}%` }} className="bg-emerald-500 h-full transition-colors" />
                    <div style={{ width: `${feesWidth}%` }} className="bg-rose-500 h-full transition-colors" />
                    <div style={{ width: `${costWidth}%` }} className="bg-zinc-400 h-full transition-colors" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-1.5 font-sans">
                    <span className="flex items-center gap-1 font-medium">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Profit ({result.netMarginPct.toFixed(0)}%)
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <span className="size-1.5 rounded-full bg-rose-500" />
                      eBay Fees ({result.effectiveFeePct.toFixed(0)}%)
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <span className="size-1.5 rounded-full bg-zinc-400" />
                      Costs
                    </span>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-1.5 text-xs font-sans py-2.5 border-t border-zinc-200/70">
                  <div className="flex justify-between text-zinc-600">
                    <span>Gross Revenue:</span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {formatMoney(result.grossRevenue, "$")}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Total eBay Fees ({result.effectiveFeePct.toFixed(1)}%):</span>
                    <span className="font-mono font-semibold text-rose-600 tabular-nums">
                      -{formatMoney(result.totalFees, "$")}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Product + Carrier Postage:</span>
                    <span className="font-mono font-semibold text-zinc-700 tabular-nums">
                      -{formatMoney(result.totalProductCosts, "$")}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600 pt-1 border-t border-zinc-200/50">
                    <span>Break-Even Floor Price:</span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {formatMoney(result.breakEvenPrice, "$")}
                    </span>
                  </div>
                </div>

                {/* Collapsible Itemized Breakdown */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowItemized(!showItemized)}
                    className="w-full min-h-11 flex items-center justify-between px-4 py-2 text-xs font-semibold text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer border-t border-zinc-200/60"
                  >
                    <span>Itemized eBay Fee Details</span>
                    {showItemized ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                  </button>

                  {showItemized && (
                    <div className="mt-1 divide-y divide-zinc-200/50 text-xs font-mono space-y-0.5">
                      <div className="flex justify-between py-1.5 text-zinc-600">
                        <span>Variable FVF ({result.appliedFvfRatePct}%)</span>
                        <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(result.variableFvf, "$")}</span>
                      </div>
                      <div className="flex justify-between py-1.5 text-zinc-600">
                        <span>Per-Order Fixed Fee</span>
                        <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(result.perOrderFee, "$")}</span>
                      </div>
                      {result.promotedListingsFee > 0 && (
                        <div className="flex justify-between py-1.5 text-zinc-600">
                          <span>Promoted Listings ({promotedListingPct}%)</span>
                          <span className="font-semibold text-zinc-900 tabular-nums">{formatMoney(result.promotedListingsFee, "$")}</span>
                        </div>
                      )}
                      {result.topRatedDiscount > 0 && (
                        <div className="flex justify-between py-1.5 text-emerald-700">
                          <span>Top Rated Plus (-10% FVF)</span>
                          <span className="font-semibold tabular-nums">-{formatMoney(result.topRatedDiscount, "$")}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-zinc-200/70">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Recommended Listing Price
                  </span>
                  <span className="text-xs font-mono font-bold text-zinc-900">
                    Target {reverseAnalysis.netMarginPct.toFixed(1)}% margin
                  </span>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight text-zinc-950 tabular-nums">
                    {formatMoney(recommendedPrice, "$")}
                  </div>
                  <span className="text-[11px] text-zinc-500 font-sans block mt-0.5 tabular-nums">
                    Est. net profit: {formatMoney(reverseAnalysis.netProfit, "$")}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs font-sans py-2.5 my-3 border-y border-zinc-200/70">
                  <div className="flex justify-between text-zinc-600">
                    <span>Total eBay Fees:</span>
                    <span className="font-mono font-semibold text-rose-600 tabular-nums">-{formatMoney(reverseAnalysis.totalFees, "$")}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>eBay Bank Deposit:</span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">{formatMoney(reverseAnalysis.ebayPayout, "$")}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Total Direct Costs:</span>
                    <span className="font-mono font-semibold text-zinc-700 tabular-nums">-{formatMoney(itemCost + shippingCost, "$")}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPriceStr(recommendedPrice.toFixed(2));
                    setCalcMode("standard");
                  }}
                  className="w-full py-2.5 px-4 min-h-11 rounded-xl border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 text-xs font-semibold font-sans flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Apply {formatMoney(recommendedPrice, "$")} to Standard View</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            )}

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

      {!isEmbed && (
        <StickyResultBar
          label={calcMode === "standard" ? "Net Profit" : "Target Price"}
          value={calcMode === "standard" ? result.netProfit : recommendedPrice}
          subLabel={calcMode === "standard" ? "Margin" : "Est. Profit"}
          subValue={calcMode === "standard" ? result.netMarginPct : undefined}
          productCost={result.totalProductCosts}
          totalFees={calcMode === "standard" ? result.totalFees : reverseAnalysis.totalFees}
          payout={calcMode === "standard" ? result.ebayPayout : reverseAnalysis.ebayPayout}
          breakEven={calcMode === "standard" ? result.breakEvenPrice : recommendedPrice}
          currencySymbol="$"
          itemizedFees={[
            { label: `Variable FVF (${result.appliedFvfRatePct}%)`, amount: result.variableFvf },
            { label: "Per-Order Fixed Fee", amount: result.perOrderFee },
            ...(result.promotedListingsFee > 0 ? [{ label: `Promoted Listings (${promotedListingPct}%)`, amount: result.promotedListingsFee }] : []),
            { label: "Item Cost (COGS)", amount: itemCost },
            { label: "Carrier Shipping", amount: shippingCost },
          ]}
        />
      )}
    </div>
  );
}
