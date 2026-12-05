import { EBAY_CATEGORY_PRESETS, FeePreset } from "@/data/fee-presets";

export type EbayStoreTier = "none" | "starter" | "store";

export interface EbayFeeInput {
  salePrice: number;
  shippingCharged?: number;
  category?: string;
  storeTier?: EbayStoreTier;
  promotedListingPct?: number;
  topRatedPlus?: boolean;
  salesTaxPct?: number;
  itemCost?: number;
  shippingCost?: number;
  targetProfitDollar?: number;
  targetMarginPct?: number;
}

export interface EbayFeeResult {
  salePrice: number;
  shippingCharged: number;
  grossRevenue: number; // seller revenue (itemPrice + shippingCharged)
  salesTaxCollected: number;
  feeBaseAmount: number; // total buyer payment including sales tax
  variableFvf: number;
  topRatedDiscount: number;
  perOrderFee: number;
  finalValueFee: number; // variableFvf - topRatedDiscount + perOrderFee
  promotedListingsFee: number;
  appliedFvfRatePct: number;
  totalFees: number;
  effectiveFeePct: number;
  itemCost: number;
  shippingCost: number;
  totalProductCosts: number;
  ebayPayout: number;
  netProfit: number;
  netMarginPct: number;
  roiPct: number;
  breakEvenPrice: number;
  targetPriceForGoal?: number;
  breakdown: { label: string; amount: number; rate?: string }[];
  dataSnippet: string;
}

function roundCents(n: number): number {
  return Number(n.toFixed(2));
}

function computeTieredFvf(
  feeBase: number,
  categoryId: string,
  preset: FeePreset | undefined,
  hasDiscountedStore: boolean
): { rawVariableFvf: number; baseRatePct: number; fixedOrderFee: number } {
  if (feeBase <= 0) {
    return { rawVariableFvf: 0, baseRatePct: preset?.fees.ratePct ?? 13.6, fixedOrderFee: 0 };
  }

  // Sneakers ($150+ qualifies for 8% FVF and $0 per-order fixed fee)
  if (categoryId === "sneakers" && feeBase >= 150) {
    return {
      rawVariableFvf: feeBase * 0.08,
      baseRatePct: 8.0,
      fixedOrderFee: 0,
    };
  }

  const fixedOrderFee = feeBase <= 10 ? 0.30 : 0.40;

  // Watches multi-tier bracket: 15% up to $1,000 | 6.5% $1,000-$7,500 | 3.0% over $7,500
  if (categoryId === "watches") {
    const t1 = Math.min(feeBase, 1000);
    const t2 = Math.max(0, Math.min(feeBase - 1000, 6500));
    const t3 = Math.max(0, feeBase - 7500);
    return {
      rawVariableFvf: t1 * 0.15 + t2 * 0.065 + t3 * 0.03,
      baseRatePct: 15.0,
      fixedOrderFee,
    };
  }

  const primaryRate = hasDiscountedStore
    ? (preset?.fees.storeRatePct ?? 12.7)
    : (preset?.fees.ratePct ?? 13.6);
  const threshold = hasDiscountedStore
    ? (preset?.fees.storeThreshold ?? 2500)
    : (preset?.fees.capThreshold ?? 7500);
  const overRate = preset?.fees.overRatePct ?? 2.35;

  const firstSlice = Math.min(feeBase, threshold);
  const overSlice = Math.max(0, feeBase - threshold);

  return {
    rawVariableFvf: (firstSlice * primaryRate) / 100 + (overSlice * overRate) / 100,
    baseRatePct: primaryRate,
    fixedOrderFee,
  };
}

function solveEbayTargetPrice(
  baseInput: EbayFeeInput,
  predicate: (candidatePrice: number) => boolean
): number {
  let low = 0;
  let high = 10000;
  // Expand upper bound if high cost/margin targets exceed $10,000
  for (let i = 0; i < 6 && !predicate(high); i++) {
    high *= 2;
  }
  for (let iter = 0; iter < 48; iter++) {
    const mid = (low + high) / 2;
    if (predicate(mid)) {
      high = mid;
    } else {
      low = mid;
    }
  }
  return roundCents(high);
}

function computeCoreFees(input: EbayFeeInput) {
  const salePrice = Math.max(0, input.salePrice || 0);
  const shippingCharged = Math.max(0, input.shippingCharged || 0);
  const categoryId = (input.category || "general").toLowerCase();
  const storeTier: EbayStoreTier = input.storeTier || "none";
  const hasDiscountedStore = storeTier === "store";
  const promotedPct = Math.min(100, Math.max(0, input.promotedListingPct || 0));
  const topRatedPlus = Boolean(input.topRatedPlus);
  const taxPct = Math.max(0, input.salesTaxPct || 0);
  const itemCost = Math.max(0, input.itemCost || 0);
  const shippingCost = Math.max(0, input.shippingCost || 0);

  const preset = EBAY_CATEGORY_PRESETS.find((p) => p.id === categoryId) || EBAY_CATEGORY_PRESETS[0];

  const grossRevenue = roundCents(salePrice + shippingCharged);
  const salesTaxCollected = roundCents(grossRevenue * (taxPct / 100));
  const feeBaseAmount = roundCents(grossRevenue + salesTaxCollected);

  const { rawVariableFvf, baseRatePct, fixedOrderFee } = computeTieredFvf(
    feeBaseAmount,
    categoryId,
    preset,
    hasDiscountedStore
  );

  const variableBeforeDiscount = roundCents(rawVariableFvf);
  const topRatedDiscount = topRatedPlus ? roundCents(variableBeforeDiscount * 0.10) : 0;
  const variableFvf = roundCents(variableBeforeDiscount - topRatedDiscount);
  const perOrderFee = roundCents(fixedOrderFee);
  const finalValueFee = roundCents(variableFvf + perOrderFee);
  const promotedListingsFee = roundCents((feeBaseAmount * promotedPct) / 100);

  const totalFees = roundCents(finalValueFee + promotedListingsFee);
  const effectiveFeePct = grossRevenue > 0 ? roundCents((totalFees / grossRevenue) * 100) : 0;
  const totalProductCosts = roundCents(itemCost + shippingCost);
  const ebayPayout = roundCents(grossRevenue - totalFees);
  const netProfit = roundCents(ebayPayout - totalProductCosts);
  const netMarginPct = grossRevenue > 0 ? roundCents((netProfit / grossRevenue) * 100) : 0;
  const roiPct = totalProductCosts > 0 ? roundCents((netProfit / totalProductCosts) * 100) : 0;

  return {
    salePrice,
    shippingCharged,
    grossRevenue,
    salesTaxCollected,
    feeBaseAmount,
    variableFvf,
    topRatedDiscount,
    perOrderFee,
    finalValueFee,
    promotedListingsFee,
    appliedFvfRatePct: baseRatePct,
    totalFees,
    effectiveFeePct,
    itemCost,
    shippingCost,
    totalProductCosts,
    ebayPayout,
    netProfit,
    netMarginPct,
    roiPct,
  };
}

/**
 * Calculates 2026 eBay US seller fees, net payout, net profit, and reverse listing price targets.
 */
export function calculateEbayFees(input: EbayFeeInput): EbayFeeResult {
  const core = computeCoreFees(input);

  const breakEvenPrice =
    core.totalProductCosts > 0 || core.shippingCharged > 0
      ? solveEbayTargetPrice(input, (p) => {
          const r = computeCoreFees({ ...input, salePrice: p });
          return r.netProfit >= 0;
        })
      : 0;

  let targetPriceForGoal: number | undefined;
  if (input.targetProfitDollar !== undefined && input.targetProfitDollar > 0) {
    const goal = input.targetProfitDollar;
    targetPriceForGoal = solveEbayTargetPrice(input, (p) => {
      const r = computeCoreFees({ ...input, salePrice: p });
      return r.netProfit >= goal;
    });
  } else if (input.targetMarginPct !== undefined && input.targetMarginPct > 0 && input.targetMarginPct < 75) {
    const goalMargin = input.targetMarginPct;
    targetPriceForGoal = solveEbayTargetPrice(input, (p) => {
      const r = computeCoreFees({ ...input, salePrice: p });
      return r.grossRevenue > 0 && r.netMarginPct >= goalMargin && r.netProfit > 0;
    });
  }

  const breakdown: { label: string; amount: number; rate?: string }[] = [
    {
      label: "Final Value Fee (Variable)",
      amount: core.variableFvf,
      rate: core.topRatedDiscount > 0 ? `${core.appliedFvfRatePct}% − 10% TRS` : `${core.appliedFvfRatePct}%`,
    },
    {
      label: "Per-Order Fixed Fee",
      amount: core.perOrderFee,
      rate: core.perOrderFee === 0 ? "$0 (Waived)" : core.feeBaseAmount <= 10 ? "$0.30" : "$0.40",
    },
  ];

  if (core.promotedListingsFee > 0) {
    breakdown.push({
      label: "Promoted Listings Ad Fee",
      amount: core.promotedListingsFee,
      rate: `${Math.max(0, input.promotedListingPct || 0)}%`,
    });
  }

  breakdown.push(
    { label: "Item Cost (COGS)", amount: core.itemCost },
    { label: "Shipping Cost Paid", amount: core.shippingCost }
  );

  const dataSnippet = `A $${core.salePrice.toFixed(2)} eBay sale incurs $${core.totalFees.toFixed(2)} in fees (${core.effectiveFeePct.toFixed(1)}% effective), depositing $${core.ebayPayout.toFixed(2)} before $${core.totalProductCosts.toFixed(2)} product & postage costs.`;

  return {
    ...core,
    breakEvenPrice,
    targetPriceForGoal,
    breakdown,
    dataSnippet,
  };
}
