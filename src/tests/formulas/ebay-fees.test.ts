import { describe, it, expect } from "vitest";
import { calculateEbayFees } from "@/lib/formulas/ebay-fees";

describe("calculateEbayFees", () => {
  it("calculates standard non-store US general order over $10 with $0.40 fixed fee", () => {
    const res = calculateEbayFees({
      salePrice: 50,
      shippingCharged: 0,
      category: "general",
      storeTier: "none",
      itemCost: 15,
      shippingCost: 5.5,
    });

    // 13.6% of $50 = $6.80 variable + $0.40 fixed = $7.20 FVF
    expect(res.variableFvf).toBe(6.8);
    expect(res.perOrderFee).toBe(0.4);
    expect(res.finalValueFee).toBe(7.2);
    expect(res.totalFees).toBe(7.2);
    expect(res.ebayPayout).toBe(42.8);
    expect(res.netProfit).toBe(22.3);
  });

  it("charges $0.30 per-order fee for orders of $10.00 or less", () => {
    const res = calculateEbayFees({
      salePrice: 10,
      category: "general",
      storeTier: "none",
    });

    expect(res.perOrderFee).toBe(0.3);
    expect(res.variableFvf).toBe(1.36);
    expect(res.finalValueFee).toBe(1.66);
  });

  it("applies sales tax and promoted listings percentage onto total buyer fee base", () => {
    const res = calculateEbayFees({
      salePrice: 80,
      shippingCharged: 10,
      salesTaxPct: 8, // 8% tax on $90 = $7.20 -> $97.20 fee base
      promotedListingPct: 5,
      category: "general",
      storeTier: "none",
      itemCost: 25,
      shippingCost: 8,
    });

    expect(res.grossRevenue).toBe(90);
    expect(res.salesTaxCollected).toBe(7.2);
    expect(res.feeBaseAmount).toBe(97.2);
    // 13.6% of 97.20 = 13.2192 -> 13.22 + 0.40 = 13.62
    expect(res.variableFvf).toBe(13.22);
    expect(res.finalValueFee).toBe(13.62);
    // Promoted 5% of 97.20 = 4.86
    expect(res.promotedListingsFee).toBe(4.86);
    expect(res.totalFees).toBe(18.48);
    expect(res.ebayPayout).toBe(71.52);
    expect(res.netProfit).toBe(38.52);
  });

  it("applies discounted store rate for electronics (9.35%) vs non-store (13.6%) and starter non-discount", () => {
    const storeRes = calculateEbayFees({
      salePrice: 200,
      category: "electronics",
      storeTier: "store",
    });
    const starterRes = calculateEbayFees({
      salePrice: 200,
      category: "electronics",
      storeTier: "starter",
    });

    expect(storeRes.appliedFvfRatePct).toBe(9.35);
    expect(storeRes.variableFvf).toBe(18.7);
    expect(starterRes.appliedFvfRatePct).toBe(13.6);
    expect(starterRes.variableFvf).toBe(27.2);
  });

  it("handles sneakers $150+ fee tier (8% and $0 fixed fee) vs under $150 (13.6% + $0.40)", () => {
    const over150 = calculateEbayFees({
      salePrice: 200,
      category: "sneakers",
    });
    const under150 = calculateEbayFees({
      salePrice: 120,
      category: "sneakers",
    });

    expect(over150.appliedFvfRatePct).toBe(8.0);
    expect(over150.perOrderFee).toBe(0);
    expect(over150.finalValueFee).toBe(16.0);

    expect(under150.appliedFvfRatePct).toBe(13.6);
    expect(under150.perOrderFee).toBe(0.4);
  });

  it("handles multi-tier watches and jewelry high-value thresholds correctly", () => {
    const watch = calculateEbayFees({
      salePrice: 8000,
      category: "watches",
    });
    // 15% * 1000 ($150) + 6.5% * 6500 ($422.50) + 3.0% * 500 ($15) = $587.50 + $0.40
    expect(watch.variableFvf).toBe(587.5);
    expect(watch.finalValueFee).toBe(587.9);

    const jewelry = calculateEbayFees({
      salePrice: 6000,
      category: "jewelry",
    });
    // 15% * 5000 ($750) + 9% * 1000 ($90) = $840 + $0.40
    expect(jewelry.variableFvf).toBe(840);
    expect(jewelry.finalValueFee).toBe(840.4);
  });

  it("handles books-media (15.3%), trading-cards (13.25%), guitars (6.7%), and store >$2,500 drop to 2.35%", () => {
    const books = calculateEbayFees({ salePrice: 20, category: "books-media" });
    expect(books.variableFvf).toBe(3.06);

    const cards = calculateEbayFees({ salePrice: 100, category: "trading-cards" });
    expect(cards.variableFvf).toBe(13.25);

    const guitar = calculateEbayFees({ salePrice: 1000, category: "guitars" });
    expect(guitar.variableFvf).toBe(67.0);

    const storeOverCap = calculateEbayFees({
      salePrice: 3500,
      category: "general",
      storeTier: "store",
    });
    // 12.7% * 2500 ($317.50) + 2.35% * 1000 ($23.50) = $341.00
    expect(storeOverCap.variableFvf).toBe(341);
  });

  it("applies 10% Top Rated Plus discount only on variable FVF", () => {
    const trs = calculateEbayFees({
      salePrice: 100,
      category: "general",
      topRatedPlus: true,
    });
    // 13.60 * 0.10 = 1.36 discount -> 12.24 variable + 0.40 fixed = 12.64
    expect(trs.topRatedDiscount).toBe(1.36);
    expect(trs.variableFvf).toBe(12.24);
    expect(trs.finalValueFee).toBe(12.64);
  });

  it("solves break-even price and reverse target profit/margin prices accurately", () => {
    const resDollar = calculateEbayFees({
      salePrice: 50,
      itemCost: 15,
      shippingCost: 5,
      category: "general",
      targetProfitDollar: 20,
    });
    expect(resDollar.breakEvenPrice).toBeGreaterThan(20);
    const verifyBreakEven = calculateEbayFees({
      salePrice: resDollar.breakEvenPrice,
      itemCost: 15,
      shippingCost: 5,
      category: "general",
    });
    expect(verifyBreakEven.netProfit).toBeGreaterThanOrEqual(0);
    expect(verifyBreakEven.netProfit).toBeLessThan(0.1);

    expect(resDollar.targetPriceForGoal).toBeDefined();
    const verifyDollar = calculateEbayFees({
      salePrice: resDollar.targetPriceForGoal!,
      itemCost: 15,
      shippingCost: 5,
      category: "general",
    });
    expect(verifyDollar.netProfit).toBeGreaterThanOrEqual(19.98);

    const resMargin = calculateEbayFees({
      salePrice: 50,
      itemCost: 15,
      shippingCost: 5,
      category: "general",
      targetMarginPct: 30,
    });
    expect(resMargin.targetPriceForGoal).toBeDefined();
    const verifyMargin = calculateEbayFees({
      salePrice: resMargin.targetPriceForGoal!,
      itemCost: 15,
      shippingCost: 5,
      category: "general",
    });
    expect(verifyMargin.netMarginPct).toBeGreaterThanOrEqual(29.95);
  });

  it("clamps zero and negative values gracefully", () => {
    const zero = calculateEbayFees({
      salePrice: -10,
      shippingCharged: -5,
      itemCost: -2,
      shippingCost: -1,
    });
    expect(zero.grossRevenue).toBe(0);
    expect(zero.totalFees).toBe(0);
    expect(zero.netProfit).toBe(0);
    expect(zero.breakEvenPrice).toBe(0);
  });

  it("handles high-ticket items exceeding $10,000 and unknown categories safely", () => {
    const highTicket = calculateEbayFees({
      salePrice: 12000,
      category: "unknown-category",
      itemCost: 8500,
      shippingCost: 150,
      promotedListingPct: 2,
      targetProfitDollar: 3000,
    });
    expect(highTicket.targetPriceForGoal).toBeGreaterThan(10000);
    const verify = calculateEbayFees({
      salePrice: highTicket.targetPriceForGoal!,
      category: "unknown-category",
      itemCost: 8500,
      shippingCost: 150,
      promotedListingPct: 2,
    });
    expect(verify.netProfit).toBeGreaterThanOrEqual(2999.9);
  });
});
