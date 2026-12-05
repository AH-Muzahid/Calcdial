import {
  ETSY_FEE_PRESETS,
  POD_ITEM_PRESETS,
  TIKTOK_CATEGORY_PRESETS,
  SHOPIFY_GATEWAY_PRESETS,
  PAYMENT_CURRENCY_PRESETS,
  EBAY_CATEGORY_PRESETS,
} from "@/data/fee-presets";
import { calculateEtsyFees } from "@/lib/formulas/etsy-fees";
import { calculatePodProfit } from "@/lib/formulas/pod-profit";
import { calculateTikTokFees } from "@/lib/formulas/tiktok-fees";
import { calculateShopifyProfit } from "@/lib/formulas/shopify-profit";
import { comparePaymentProcessors } from "@/lib/formulas/stripe-vs-paypal";
import { calculateEbayFees } from "@/lib/formulas/ebay-fees";
import type { FAQItem, WorkedExample } from "@/data/tools-registry";

export interface PresetRateFact {
  label: string;
  value: string;
}

export interface PresetPriceTierRow {
  ticket: string;
  fees: string;
  payout: string;
  effectiveRate: string;
  note: string;
}

export interface PresetSeoData {
  presetId: string;
  presetLabel: string;
  title: string;
  h1: string;
  description: string;
  introSummary: string;
  ratesSummary: PresetRateFact[];
  sampleWorkedExample: WorkedExample;
  presetFaq: FAQItem;
  uniqueSectionTitle: string;
  uniqueParagraphs: string[];
  priceTierColumns: [string, string, string, string, string];
  priceTierRows: PresetPriceTierRow[];
  extraFaqs: FAQItem[];
  mappedCurrency?: string;
}

const POD_DISPLAY_NAMES: Record<string, { singular: string; plural: string; sampleRetail: number }> = {
  "t-shirts": { singular: "T-Shirt", plural: "T-Shirts", sampleRetail: 28 },
  hoodies: { singular: "Hoodie", plural: "Hoodies", sampleRetail: 48 },
  mugs: { singular: "Mug", plural: "Mugs", sampleRetail: 18 },
  totes: { singular: "Tote Bag", plural: "Tote Bags", sampleRetail: 24 },
  posters: { singular: "Poster", plural: "Posters", sampleRetail: 22 },
  "phone-cases": { singular: "Phone Case", plural: "Phone Cases", sampleRetail: 25 },
  stickers: { singular: "Sticker", plural: "Stickers", sampleRetail: 6 },
  canvas: { singular: "Canvas Print", plural: "Canvas Prints", sampleRetail: 55 },
  pillows: { singular: "Throw Pillow", plural: "Throw Pillows", sampleRetail: 34 },
  ornaments: { singular: "Ornament", plural: "Ornaments", sampleRetail: 16 },
};

const TIKTOK_DISPLAY_NAMES: Record<string, string> = {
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

const SHOPIFY_GATEWAY_NAMES: Record<string, string> = {
  "shopify-payments": "Shopify Payments",
  stripe: "Stripe",
  paypal: "PayPal",
  square: "Square",
  "authorize-net": "Authorize.Net",
  "2checkout": "2Checkout",
  klarna: "Klarna",
  afterpay: "Afterpay",
  worldpay: "Worldpay",
  adyen: "Adyen",
};

const COUNTRY_TO_MARKETPLACE_CURRENCY: Record<string, string> = {
  us: "usd",
  uk: "gbp",
  ca: "cad",
  au: "aud",
  de: "eur",
  fr: "eur",
  nl: "eur",
  it: "eur",
  es: "eur",
  in: "inr",
};

const EBAY_DISPLAY_NAMES: Record<string, { label: string; samplePrice: number; sampleCogs: number }> = {
  general: { label: "Most Categories", samplePrice: 50, sampleCogs: 15 },
  electronics: { label: "Electronics & Tech", samplePrice: 200, sampleCogs: 110 },
  clothing: { label: "Clothing & Apparel", samplePrice: 45, sampleCogs: 14 },
  sneakers: { label: "Sneakers ($150+ Tier)", samplePrice: 220, sampleCogs: 140 },
  "trading-cards": { label: "Trading Cards & CCG", samplePrice: 80, sampleCogs: 35 },
  jewelry: { label: "Fine Jewelry", samplePrice: 300, sampleCogs: 150 },
  watches: { label: "Watches & Accessories", samplePrice: 600, sampleCogs: 350 },
  "books-media": { label: "Books, Movies & Music", samplePrice: 25, sampleCogs: 5 },
  guitars: { label: "Guitars & Basses", samplePrice: 850, sampleCogs: 500 },
  "home-garden": { label: "Home & Garden", samplePrice: 65, sampleCogs: 22 },
};

function formatPresetMoney(amount: number, symbol: string, currency: string): string {
  if (currency === "VND" || currency === "JPY") {
    return `${symbol}${Math.round(amount).toLocaleString("en-US")}`;
  }
  return `${symbol}${amount.toFixed(2)}`;
}

function buildEtsyPreset(presetId: string): PresetSeoData | null {
  const preset = ETSY_FEE_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const tickets =
    preset.currency === "VND"
      ? [250000, 600000, 1200000, 2500000]
      : preset.currency === "INR"
      ? [800, 2000, 4000, 8000]
      : preset.currency === "TRY"
      ? [500, 1000, 2000, 4000]
      : [15, 35, 65, 120];

  const samplePrice = tickets[1];
  const res = calculateEtsyFees({
    itemPrice: samplePrice,
    shippingCharge: 0,
    country: preset.id,
    offsiteAdsOptIn: false,
  });
  const adsRes = calculateEtsyFees({
    itemPrice: samplePrice,
    shippingCharge: 0,
    country: preset.id,
    offsiteAdsOptIn: true,
    offsiteAdsRate: 0.15,
  });
  const intlRes = calculateEtsyFees({
    itemPrice: samplePrice,
    shippingCharge: 0,
    country: preset.id,
    isInternationalBuyer: true,
  });

  const listingStr = formatPresetMoney(preset.fees.listingFee, preset.currencySymbol, preset.currency);
  const fixedStr = formatPresetMoney(preset.fees.processingFixed, preset.currencySymbol, preset.currency);
  const samplePriceStr = formatPresetMoney(samplePrice, preset.currencySymbol, preset.currency);
  const totalFeesStr = formatPresetMoney(res.totalFees, preset.currencySymbol, preset.currency);
  const payoutStr = formatPresetMoney(res.etsyPayout, preset.currencySymbol, preset.currency);
  const adsTotalStr = formatPresetMoney(adsRes.totalFees, preset.currencySymbol, preset.currency);
  const intlDiffStr = formatPresetMoney(intlRes.totalFees - res.totalFees, preset.currencySymbol, preset.currency);
  const regText =
    preset.fees.regulatoryPct > 0 ? `${preset.fees.regulatoryPct}% regulatory operating fee` : "0% regulatory fee";

  const priceTierRows: PresetPriceTierRow[] = tickets.map((t) => {
    const r = calculateEtsyFees({ itemPrice: t, shippingCharge: 0, country: preset.id, offsiteAdsOptIn: false });
    const rAds = calculateEtsyFees({ itemPrice: t, shippingCharge: 0, country: preset.id, offsiteAdsOptIn: true, offsiteAdsRate: 0.15 });
    return {
      ticket: formatPresetMoney(t, preset.currencySymbol, preset.currency),
      fees: formatPresetMoney(r.totalFees, preset.currencySymbol, preset.currency),
      payout: formatPresetMoney(r.etsyPayout, preset.currencySymbol, preset.currency),
      effectiveRate: `${r.effectiveFeePct.toFixed(1)}%`,
      note: `${formatPresetMoney(rAds.totalFees, preset.currencySymbol, preset.currency)} w/ 15% Ads`,
    };
  });

  const title = `Etsy Fee Calculator ${preset.country} (${preset.currency})`;
  const description = `Calculate 2026 Etsy ${preset.country} seller fees in ${preset.currency}: ${listingStr} listing, 6.5% transaction, ${preset.fees.processingPct}% + ${fixedStr} processing & ${regText}.`;

  return {
    presetId,
    presetLabel: `${preset.country} (${preset.currency})`,
    title: title.length <= 60 ? title : `Etsy Fee Calculator (${preset.country} ${preset.currency})`,
    h1: `Etsy Fee Calculator — ${preset.country} (${preset.currency})`,
    description: description.slice(0, 158),
    introSummary: `Pre-configured for ${preset.country} Etsy sellers settling in ${preset.currency} (${preset.currencySymbol}), including localized ${preset.fees.processingPct}% + ${fixedStr} payment processing and ${regText}.`,
    ratesSummary: [
      { label: "Listing Fee", value: `${listingStr} / item` },
      { label: "Transaction Fee", value: `${preset.fees.transactionPct}%` },
      { label: "Payment Processing", value: `${preset.fees.processingPct}% + ${fixedStr}` },
      { label: "Regulatory Fee", value: preset.fees.regulatoryPct > 0 ? `${preset.fees.regulatoryPct}%` : "None (0%)" },
    ],
    sampleWorkedExample: {
      label: `${preset.country} Domestic Sale (${samplePriceStr}, Free Shipping, No Ads)`,
      inputs: {
        "Item Price": samplePriceStr,
        "Shipping Charged": formatPresetMoney(0, preset.currencySymbol, preset.currency),
        Country: preset.country,
        "Offsite Ads": "Off",
      },
      result: {
        "Gross Revenue": samplePriceStr,
        "Etsy Fees": totalFeesStr,
        "Est. Bank Deposit": payoutStr,
        "Effective Fee %": `${res.effectiveFeePct.toFixed(1)}%`,
      },
    },
    uniqueSectionTitle: `2026 Etsy Fee Breakdown for ${preset.country} (${preset.currency}) Sellers`,
    uniqueParagraphs: [
      `For shops registered in ${preset.country}, every order starts with ${listingStr} for the listing renewal, a 6.5% transaction fee, and ${preset.fees.processingPct}% + ${fixedStr} for Etsy Payments processing in ${preset.currency}. ${preset.fees.regulatoryPct > 0 ? `Because ${preset.country} carries a ${preset.fees.regulatoryPct}% Regulatory Operating Fee (effective June 2026), Etsy deducts an extra ${formatPresetMoney(res.regulatoryFee, preset.currencySymbol, preset.currency)} on a ${samplePriceStr} sale.` : `Sellers registered in ${preset.country} pay 0.00% in local Regulatory Operating Fees, keeping baseline platform deductions lower than UK, French, or Canadian shops.`}`,
      `On a typical ${samplePriceStr} domestic order in ${preset.country} with free shipping, total standard Etsy fees reach ${totalFeesStr} (${res.effectiveFeePct.toFixed(1)}%), leaving ${payoutStr} before COGS and postage. If that same ${samplePriceStr} order is attributed to an Etsy Offsite Ad (15% tier), total deductions jump to ${adsTotalStr} (${adsRes.effectiveFeePct.toFixed(1)}%).`,
      `Cross-border buyers or non-${preset.currency} listings also trigger currency conversion or international card surcharges: toggling International Buyer adds ${intlDiffStr} (+1.0% cross-border) on a ${samplePriceStr} checkout. Always price ${preset.country} SKUs using the Reverse Target Price mode above if you need guaranteed margin headroom across both domestic and ad-driven orders.`,
    ],
    priceTierColumns: ["Order Total", "Standard Fees", "Est. Payout", "Effective %", "With 15% Offsite Ads"],
    priceTierRows,
    presetFaq: {
      question: `What are Etsy seller fees in ${preset.country} (${preset.currency}) in 2026?`,
      answer: `Etsy sellers based in ${preset.country} pay ${listingStr} per listing renewal, a 6.5% transaction fee on item price plus shipping, ${preset.fees.processingPct}% + ${fixedStr} Etsy Payments processing, and a ${regText}. On a ${samplePriceStr} domestic order, total fees are ${totalFeesStr} (${res.effectiveFeePct.toFixed(1)}%), leaving ${payoutStr} before COGS.`,
    },
    extraFaqs: [
      {
        question: `Does Etsy charge a Regulatory Operating Fee in ${preset.country}?`,
        answer: preset.fees.regulatoryPct > 0
          ? `Yes. As of June 2026, Etsy assesses a ${preset.fees.regulatoryPct}% Regulatory Operating Fee on sellers with bank accounts in ${preset.country}, applied to the total order price including shipping.`
          : `No. Shops with a registered bank account in ${preset.country} currently pay 0.00% Regulatory Operating Fees in 2026.`,
      },
      {
        question: `How much does Etsy take on a ${samplePriceStr} ${preset.country} sale with 15% Offsite Ads?`,
        answer: `Adding the 15% Offsite Ads fee increases total deductions on a ${samplePriceStr} ${preset.country} order from ${totalFeesStr} to ${adsTotalStr} (${adsRes.effectiveFeePct.toFixed(1)}% of gross revenue).`,
      },
    ],
  };
}

function buildPodPreset(presetId: string): PresetSeoData | null {
  const preset = POD_ITEM_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const meta = POD_DISPLAY_NAMES[preset.id] || {
    singular: preset.id,
    plural: preset.id,
    sampleRetail: 30,
  };

  const resEtsy = calculatePodProfit({
    retailPrice: meta.sampleRetail,
    basePrintCost: preset.fees.baseCost,
    shippingCost: preset.fees.defaultShipping,
    salesChannel: "etsy",
    productType: preset.id,
  });
  const resShopify = calculatePodProfit({
    retailPrice: meta.sampleRetail,
    basePrintCost: preset.fees.baseCost,
    shippingCost: preset.fees.defaultShipping,
    salesChannel: "shopify",
    productType: preset.id,
  });

  const baseStr = `$${preset.fees.baseCost.toFixed(2)}`;
  const shipStr = `$${preset.fees.defaultShipping.toFixed(2)}`;
  const landedStr = `$${(preset.fees.baseCost + preset.fees.defaultShipping).toFixed(2)}`;
  const retailStr = `$${meta.sampleRetail.toFixed(2)}`;

  const retailSteps = [
    Math.max(8, Math.round(meta.sampleRetail * 0.8)),
    meta.sampleRetail,
    Math.round(meta.sampleRetail * 1.25),
    Math.round(meta.sampleRetail * 1.5),
  ];

  const priceTierRows: PresetPriceTierRow[] = retailSteps.map((price) => {
    const etsy = calculatePodProfit({
      retailPrice: price,
      basePrintCost: preset.fees.baseCost,
      shippingCost: preset.fees.defaultShipping,
      salesChannel: "etsy",
      productType: preset.id,
    });
    const shopify = calculatePodProfit({
      retailPrice: price,
      basePrintCost: preset.fees.baseCost,
      shippingCost: preset.fees.defaultShipping,
      salesChannel: "shopify",
      productType: preset.id,
    });
    return {
      ticket: `$${price.toFixed(2)}`,
      fees: `$${etsy.marketplaceFee.toFixed(2)} (Etsy)`,
      payout: `$${etsy.netProfit.toFixed(2)} net`,
      effectiveRate: `${etsy.netMarginPct.toFixed(1)}% margin`,
      note: `$${shopify.netProfit.toFixed(2)} on Shopify`,
    };
  });

  return {
    presetId,
    presetLabel: meta.plural,
    title: `Print-on-Demand ${meta.plural} Profit Calculator`,
    h1: `Print-on-Demand ${meta.singular} Profit Calculator`,
    description: `Calculate print-on-demand ${meta.plural.toLowerCase()} profit margins with ${baseStr} base print cost, ${shipStr} shipping, Etsy/Shopify fees & ad spend for 2026.`,
    introSummary: `Pre-loaded with typical Printify/Printful ${meta.singular.toLowerCase()} unit economics: ${baseStr} blank + print cost and ${shipStr} fulfillment shipping.`,
    ratesSummary: [
      { label: "Avg Base Print Cost", value: baseStr },
      { label: "Fulfillment Shipping", value: shipStr },
      { label: "Sample Retail Price", value: retailStr },
      { label: "Net Margin (Etsy)", value: `${resEtsy.netMarginPct.toFixed(1)}%` },
    ],
    sampleWorkedExample: {
      label: `POD ${meta.singular} (${retailStr} Retail on Etsy, ${baseStr} Base Cost)`,
      inputs: {
        "Retail Price": retailStr,
        "Base Cost": baseStr,
        "Platform Fee": `$${resEtsy.marketplaceFee.toFixed(2)}`,
        "Ad Spend": "$0.00",
      },
      result: {
        "Gross Margin": `${resEtsy.grossMarginPct.toFixed(1)}%`,
        "Net Profit": `$${resEtsy.netProfit.toFixed(2)}`,
        "Net Margin": `${resEtsy.netMarginPct.toFixed(1)}%`,
      },
    },
    uniqueSectionTitle: `Print-on-Demand ${meta.plural} Unit Economics & Break-Even Pricing (2026)`,
    uniqueParagraphs: [
      `Custom print-on-demand ${meta.plural.toLowerCase()} carry an average blank and DTG/sublimation production cost of ${baseStr} plus ${shipStr} provider shipping—putting total landed fulfillment cost at ${landedStr} per unit before marketplace fees.`,
      `At a ${retailStr} retail price with free shipping baked in, Etsy deducts $${resEtsy.marketplaceFee.toFixed(2)} in platform and payment fees, leaving $${resEtsy.netProfit.toFixed(2)} net profit (${resEtsy.netMarginPct.toFixed(1)}% margin). Selling that exact ${meta.singular.toLowerCase()} on your own Shopify store reduces platform fees to $${resShopify.marketplaceFee.toFixed(2)} and raises net profit to $${resShopify.netProfit.toFixed(2)} (${resShopify.netMarginPct.toFixed(1)}% margin).`,
      `Before running paid ads or turning on Etsy Offsite Ads, make sure your minimum floor price clears $${resEtsy.breakEvenPrice.toFixed(2)} on Etsy (${resShopify.breakEvenPrice.toFixed(2)} on Shopify). Target at least a 30%–35% gross margin on ${meta.plural.toLowerCase()} so ad acquisition never wipes out your unit profit.`,
    ],
    priceTierColumns: ["Retail Price", "Etsy Fees", "Etsy Net Profit", "Etsy Margin", "Shopify Net Profit"],
    priceTierRows,
    presetFaq: {
      question: `How much profit can you make selling print-on-demand ${meta.plural.toLowerCase()}?`,
      answer: `With an average ${baseStr} production cost and ${shipStr} shipping, selling a custom ${meta.singular.toLowerCase()} for ${retailStr} on Etsy yields $${resEtsy.netProfit.toFixed(2)} net profit (${resEtsy.netMarginPct.toFixed(1)}% margin) after $${resEtsy.marketplaceFee.toFixed(2)} in platform fees, before paid ad spend.`,
    },
    extraFaqs: [
      {
        question: `What is the break-even price for a print-on-demand ${meta.singular.toLowerCase()} on Etsy?`,
        answer: `Covering ${baseStr} base print cost, ${shipStr} provider shipping, and Etsy's 6.5% transaction + 3% + $0.25 processing + $0.20 listing fees requires a minimum selling price of $${resEtsy.breakEvenPrice.toFixed(2)} when offering free shipping.`,
      },
      {
        question: `Is Shopify more profitable than Etsy for ${meta.plural.toLowerCase()}?`,
        answer: `Per transaction, Shopify keeps $${(resShopify.netProfit - resEtsy.netProfit).toFixed(2)} more profit on a ${retailStr} ${meta.singular.toLowerCase()} ($${resShopify.netProfit.toFixed(2)} vs $${resEtsy.netProfit.toFixed(2)} on Etsy) because Shopify charges 2.9% + $0.30 instead of Etsy's 6.5% marketplace commission—assuming organic or low-CAC traffic.`,
      },
    ],
  };
}

function buildTikTokPreset(presetId: string): PresetSeoData | null {
  const preset = TIKTOK_CATEGORY_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const catName = TIKTOK_DISPLAY_NAMES[preset.id] || preset.id;
  const referralPct = preset.fees.referralPct ?? 6.0;
  const samplePrice = preset.id === "electronics" ? 60 : 30;
  const sampleCogs = preset.id === "electronics" ? 24 : 9;

  const resNoAff = calculateTikTokFees({
    salePrice: samplePrice,
    category: preset.id,
    creatorAffiliatePct: 0,
    cogs: sampleCogs,
    shippingCost: 4,
  });
  const res = calculateTikTokFees({
    salePrice: samplePrice,
    category: preset.id,
    creatorAffiliatePct: 10,
    cogs: sampleCogs,
    shippingCost: 4,
  });

  const tickets = preset.id === "electronics" ? [35, 60, 100, 200] : [18, 30, 50, 80];
  const priceTierRows: PresetPriceTierRow[] = tickets.map((p) => {
    const c = Math.round(p * 0.3);
    const noAff = calculateTikTokFees({ salePrice: p, category: preset.id, creatorAffiliatePct: 0, cogs: c, shippingCost: 4 });
    const withAff = calculateTikTokFees({ salePrice: p, category: preset.id, creatorAffiliatePct: 10, cogs: c, shippingCost: 4 });
    return {
      ticket: `$${p.toFixed(2)}`,
      fees: `$${(noAff.referralFee + noAff.paymentProcessingFee).toFixed(2)}`,
      payout: `$${noAff.netPayout.toFixed(2)}`,
      effectiveRate: `${noAff.effectiveFeePct.toFixed(1)}% base`,
      note: `$${withAff.netProfit.toFixed(2)} net w/ 10% Aff.`,
    };
  });

  return {
    presetId,
    presetLabel: catName,
    title: `TikTok Shop ${catName} Fee Calculator (${referralPct}%)`,
    h1: `TikTok Shop Fee Calculator — ${catName}`,
    description: `Calculate 2026 TikTok Shop ${catName.toLowerCase()} seller fees & margins: ${referralPct}% category referral, 1.8% + $0.30 processing & creator affiliate cuts.`,
    introSummary: `Configured for TikTok Shop ${catName} listings (${referralPct.toFixed(1)}% category referral fee plus 1.8% + $0.30 checkout processing).`,
    ratesSummary: [
      { label: "Category Referral Fee", value: `${referralPct.toFixed(1)}%` },
      { label: "Payment Processing", value: "1.8% + $0.30" },
      { label: "Base Take Rate", value: `${(referralPct + 1.8).toFixed(1)}% + $0.30` },
      { label: "Sample Net Margin", value: `${res.netMarginPct.toFixed(1)}%` },
    ],
    sampleWorkedExample: {
      label: `${catName} Order ($${samplePrice.toFixed(2)}, 10% Creator Affiliate)`,
      inputs: {
        "Sale Price": `$${samplePrice.toFixed(2)}`,
        Category: `${catName} (${referralPct}%)`,
        "Affiliate %": "10%",
        COGS: `$${sampleCogs.toFixed(2)}`,
      },
      result: {
        "Platform Fee": `$${(res.referralFee + res.paymentProcessingFee).toFixed(2)}`,
        "Creator Fee": `$${res.affiliateCommission.toFixed(2)}`,
        "Net Profit": `$${res.netProfit.toFixed(2)}`,
        "Net Margin": `${res.netMarginPct.toFixed(1)}%`,
      },
    },
    uniqueSectionTitle: `2026 TikTok Shop ${catName} Commission & Creator Margin Guide`,
    uniqueParagraphs: [
      `Selling in TikTok Shop's ${catName} category carries a ${referralPct.toFixed(1)}% category referral fee on gross item price alongside a 1.8% + $0.30 payment processing deduction across total buyer payment.`,
      `On a $${samplePrice.toFixed(2)} organic ${catName} sale ($${sampleCogs.toFixed(2)} COGS, $4.00 shipping), TikTok platform fees total $${resNoAff.totalFees.toFixed(2)} (${resNoAff.effectiveFeePct.toFixed(1)}%), leaving $${resNoAff.netPayout.toFixed(2)} payout and $${resNoAff.netProfit.toFixed(2)} net profit (${resNoAff.netMarginPct.toFixed(1)}% margin).`,
      `When a TikTok Affiliate creator drives that $${samplePrice.toFixed(2)} order at a 10% commission ($${res.affiliateCommission.toFixed(2)}), your total deductions jump to $${res.totalFees.toFixed(2)} (${res.effectiveFeePct.toFixed(1)}%), compressing net profit to $${res.netProfit.toFixed(2)}. Factor in TikTok's 20% refund administration fee on returned items when setting affiliate caps.`,
    ],
    priceTierColumns: ["Sale Price", "Base Platform Fees", "Bank Deposit", "Base Fee %", "Profit w/ 10% Creator"],
    priceTierRows,
    presetFaq: {
      question: `What is the TikTok Shop referral fee for ${catName} in 2026?`,
      answer: `TikTok Shop charges a ${referralPct.toFixed(1)}% category referral fee for ${catName} plus 1.8% + $0.30 in payment processing. On a $${samplePrice.toFixed(2)} order with a 10% creator affiliate commission, total deductions are $${res.totalFees.toFixed(2)} (${res.effectiveFeePct.toFixed(1)}%).`,
    },
    extraFaqs: [
      {
        question: `How much does TikTok Shop pay out on a $${samplePrice.toFixed(2)} ${catName} sale without affiliates?`,
        answer: `Without a creator affiliate commission, a $${samplePrice.toFixed(2)} ${catName} order pays $${resNoAff.netPayout.toFixed(2)} to your settlement balance after $${resNoAff.totalFees.toFixed(2)} in referral and processing fees.`,
      },
      {
        question: `Are TikTok Shop ${catName} creator commissions charged on shipping?`,
        answer: `No. Creator affiliate commissions are calculated on the net item sale price excluding shipping charges and sales taxes, whereas the 1.8% + $0.30 processing fee applies to total buyer checkout.`,
      },
    ],
  };
}

function buildShopifyPreset(presetId: string): PresetSeoData | null {
  const preset = SHOPIFY_GATEWAY_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const gwName = SHOPIFY_GATEWAY_NAMES[preset.id] || preset.id;
  const isNative = preset.id === "shopify-payments";
  const surchargePct = isNative ? 0 : preset.fees.transactionPct;

  const res = calculateShopifyProfit({
    itemPrice: 50,
    cogs: 15,
    shippingCost: 5,
    adSpend: 12,
    shopifyPlan: "basic",
    gateway: preset.id,
  });
  const resShopifyPlan = calculateShopifyProfit({
    itemPrice: 50,
    cogs: 15,
    shippingCost: 5,
    adSpend: 12,
    shopifyPlan: "shopify",
    gateway: preset.id,
  });

  const surchargeText = surchargePct > 0 ? `+${surchargePct}% Shopify surcharge` : "0% Shopify surcharge";

  const tickets = [25, 50, 100, 250];
  const priceTierRows: PresetPriceTierRow[] = tickets.map((p) => {
    const basic = calculateShopifyProfit({ itemPrice: p, cogs: p * 0.3, shippingCost: 5, adSpend: 0, shopifyPlan: "basic", gateway: preset.id });
    const grow = calculateShopifyProfit({ itemPrice: p, cogs: p * 0.3, shippingCost: 5, adSpend: 0, shopifyPlan: "shopify", gateway: preset.id });
    const saved = basic.totalPlatformFees - grow.totalPlatformFees;
    return {
      ticket: `$${p.toFixed(2)}`,
      fees: `$${basic.totalPlatformFees.toFixed(2)}`,
      payout: `$${basic.netPayout.toFixed(2)}`,
      effectiveRate: `${((basic.totalPlatformFees / p) * 100).toFixed(2)}%`,
      note: saved > 0 ? `Save $${saved.toFixed(2)} on $105 plan` : `Same rate on $105 plan`,
    };
  });

  return {
    presetId,
    presetLabel: `${gwName} (${preset.fees.ratePct}%)`,
    title: `Shopify ${gwName} Fee & Profit Calculator`,
    h1: `Shopify Profit Calculator — ${gwName}`,
    description: `Calculate Shopify store net profit & break-even ROAS using ${gwName} (${preset.fees.ratePct}% + $${preset.fees.fixedFee.toFixed(2)} and ${surchargeText} on Basic plan).`,
    introSummary: `Pre-selected for ${gwName} on Shopify Basic: ${preset.fees.ratePct}% + $${preset.fees.fixedFee.toFixed(2)} gateway processing plus ${surchargeText}.`,
    ratesSummary: [
      { label: "Gateway Rate", value: `${preset.fees.ratePct}% + $${preset.fees.fixedFee.toFixed(2)}` },
      { label: "3rd-Party Surcharge", value: surchargePct > 0 ? `${surchargePct}% (Basic)` : "0% (Waived)" },
      { label: "Fees on $50 Order", value: `$${res.totalPlatformFees.toFixed(2)}` },
      { label: "Break-Even ROAS", value: `${res.breakEvenRoas.toFixed(2)}x` },
    ],
    sampleWorkedExample: {
      label: `$50.00 Shopify Order via ${gwName} (Basic Plan)`,
      inputs: {
        "Retail Price": "$50.00",
        COGS: "$15.00",
        Shipping: "$5.00",
        "Payment Fee": `$${res.totalPlatformFees.toFixed(2)}`,
        "Ad Spend": "$12.00",
      },
      result: {
        "Retail Price": "$50.00",
        "Total Fees": `$${res.totalPlatformFees.toFixed(2)}`,
        "Net Profit": `$${res.netProfit.toFixed(2)}`,
        "Net Margin %": `${res.netMarginPct.toFixed(1)}%`,
      },
    },
    uniqueSectionTitle: `Shopify Fee & Break-Even ROAS Analysis via ${gwName} (2026)`,
    uniqueParagraphs: [
      `Using ${gwName} on Shopify Basic ($39/month) pairs ${gwName}'s gateway processing rate of ${preset.fees.ratePct}% + $${preset.fees.fixedFee.toFixed(2)} with ${surchargePct > 0 ? `Shopify's ${surchargePct}% external transaction surcharge—raising total Basic transaction deductions to ${(preset.fees.ratePct + surchargePct).toFixed(2)}% + $${preset.fees.fixedFee.toFixed(2)}.` : `0% platform transaction surcharge when Shopify Payments is active.`}`,
      `On a $50.00 order ($15 COGS, $5 postage, $12 CAC), total ${gwName} + Shopify fees equal $${res.totalPlatformFees.toFixed(2)}, leaving $${res.netProfit.toFixed(2)} net profit (${res.netMarginPct.toFixed(1)}% margin) and requiring a ${res.breakEvenRoas.toFixed(2)}x minimum ROAS to stay profitable on paid ads.`,
      surchargePct > 0
        ? `Upgrading from Basic ($39/mo) to the Shopify plan ($105/mo) cuts Shopify's third-party surcharge from 2.0% to 1.0%, dropping fees on a $50 order from $${res.totalPlatformFees.toFixed(2)} to $${resShopifyPlan.totalPlatformFees.toFixed(2)} and paying back the $66/mo plan difference at $6,600/month in gross gateway volume.`
        : `Because ${gwName} avoids Shopify's external gateway surcharge, upgrading from Basic ($39/mo) to Shopify ($105/mo) only saves 0.2% on credit card rates—breaking even at high monthly volume (~$33,000/month).`,
    ],
    priceTierColumns: ["Order Total", "Basic Plan Fees", "Bank Deposit", "Effective %", "Shopify ($105/mo) Plan"],
    priceTierRows,
    presetFaq: {
      question: `Does Shopify charge an extra fee when using ${gwName}?`,
      answer: isNative
        ? `No. Native Shopify Payments waives all third-party transaction surcharges (0% extra), charging only ${preset.fees.ratePct}% + $${preset.fees.fixedFee.toFixed(2)} on the Basic plan.`
        : `Yes, on top of ${gwName}'s ${preset.fees.ratePct}% + $${preset.fees.fixedFee.toFixed(2)} processing rate, Shopify charges a ${surchargePct}% third-party transaction fee on Basic (1.0% on Shopify plan, 0.6% on Advanced) unless waived for BNPL/regional arrangements.`,
    },
    extraFaqs: [
      {
        question: `What are total ${gwName} fees on a $50 Shopify Basic order?`,
        answer: `On a $50.00 order via ${gwName} on Shopify Basic, combined gateway and platform fees total $${res.totalPlatformFees.toFixed(2)}, leaving $${res.netPayout.toFixed(2)} bank payout before product COGS and postage.`,
      },
      {
        question: `What break-even ROAS do I need when processing Shopify orders with ${gwName}?`,
        answer: `With $15.00 COGS and $5.00 postage on a $50.00 product, your break-even ROAS via ${gwName} is ${res.breakEvenRoas.toFixed(2)}x—meaning every $1 spent on Meta or Google Ads must return at least $${res.breakEvenRoas.toFixed(2)} in gross sales.`,
      },
    ],
  };
}

function buildComparisonPreset(presetId: string): PresetSeoData | null {
  const preset = ETSY_FEE_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const mappedCurrency = COUNTRY_TO_MARKETPLACE_CURRENCY[preset.id] || "usd";
  const sym = preset.currencySymbol;
  const tickets = preset.currency === "INR" ? [1000, 2000, 5000, 10000] : [25, 50, 100, 250];
  const samplePrice = tickets[1];
  const cogs = preset.currency === "INR" ? 700 : 18;
  const ship = preset.currency === "INR" ? 150 : 5;
  const gross = samplePrice + ship;
  const fixedVal = preset.currency === "INR" ? 25 : 0.3;

  const etsyRes = calculateEtsyFees({
    itemPrice: samplePrice,
    shippingCharge: ship,
    itemCost: cogs,
    country: preset.id,
  });

  const shopifyFee = Number((gross * 0.029 + fixedVal).toFixed(2));
  const shopifyNet = Number((gross - cogs - shopifyFee).toFixed(2));
  const tiktokFee = Number((samplePrice * 0.06 + gross * 0.018 + fixedVal).toFixed(2));
  const tiktokNet = Number((gross - cogs - tiktokFee).toFixed(2));

  const formatVal = (v: number) => `${sym}${v.toFixed(2)}`;

  const priceTierRows: PresetPriceTierRow[] = tickets.map((t) => {
    const g = t + ship;
    const e = calculateEtsyFees({ itemPrice: t, shippingCharge: ship, country: preset.id });
    const sFee = g * 0.029 + fixedVal;
    const ttFee = t * 0.06 + g * 0.018 + fixedVal;
    return {
      ticket: formatVal(t),
      fees: `${formatVal(e.totalFees)} (Etsy)`,
      payout: `${formatVal(g - sFee)} (Shopify)`,
      effectiveRate: `${formatVal(g - ttFee)} (TikTok)`,
      note: `+${formatVal((g - sFee) - e.etsyPayout)} Shopify edge`,
    };
  });

  return {
    presetId,
    presetLabel: `${preset.country} (${preset.currency})`,
    mappedCurrency,
    title: `Etsy vs. Shopify vs. TikTok Shop Fees — ${preset.country}`,
    h1: `Etsy vs. Shopify vs. TikTok Shop — ${preset.country} (${preset.currency})`,
    description: `Compare Etsy (${preset.fees.processingPct}% processing + ${preset.fees.regulatoryPct}% reg. fee), Shopify, and TikTok Shop net payouts for ${preset.country} sellers.`,
    introSummary: `Localized 3-way channel comparison for ${preset.country} (${preset.currency}) factoring in ${preset.country}'s ${preset.fees.processingPct}% Etsy Payments rate and ${preset.fees.regulatoryPct}% regulatory operating fee.`,
    ratesSummary: [
      { label: `Etsy (${preset.country})`, value: `6.5% + ${preset.fees.processingPct}% + ${preset.fees.regulatoryPct}% reg.` },
      { label: "Shopify Payments", value: "2.9% + $0.30 (0% cut)" },
      { label: "TikTok Shop", value: "6.0% + 1.8% + $0.30" },
      { label: "Top Take-Home", value: "Shopify" },
    ],
    sampleWorkedExample: {
      label: `${preset.country} ${formatVal(samplePrice)} Product (+ ${formatVal(ship)} Shipping)`,
      inputs: {
        Price: formatVal(samplePrice),
        COGS: formatVal(cogs),
        Shipping: formatVal(ship),
      },
      result: {
        Price: formatVal(samplePrice),
        "Shopify Net": formatVal(shopifyNet),
        "TikTok Net": formatVal(tiktokNet),
        "Etsy Net": formatVal(etsyRes.netProfit),
      },
    },
    uniqueSectionTitle: `Channel Profit Comparison for ${preset.country} (${preset.currency}) Sellers`,
    uniqueParagraphs: [
      `For merchants operating out of ${preset.country}, marketplace fee structures diverge sharply once localized Etsy Payments (${preset.fees.processingPct}% + ${formatPresetMoney(preset.fees.processingFixed, sym, preset.currency)}) and ${preset.country}'s ${preset.fees.regulatoryPct}% Regulatory Operating Fee are included.`,
      `On a ${formatVal(samplePrice)} order (+ ${formatVal(ship)} shipping, ${formatVal(cogs)} COGS) in ${preset.country}, Shopify retains ${formatVal(shopifyNet)} net profit versus ${formatVal(tiktokNet)} on TikTok Shop and ${formatVal(etsyRes.netProfit)} on Etsy before ad acquisition costs.`,
      `Across 100 monthly orders in ${preset.country}, selling directly on Shopify keeps an extra ${formatVal((shopifyNet - etsyRes.netProfit) * 100)} every month compared to Etsy—offsetting Shopify's monthly subscription once your store passes ~40–50 orders per month.`,
    ],
    priceTierColumns: ["Item Price", "Etsy Fees", "Shopify Payout", "TikTok Payout", "Shopify vs Etsy Edge"],
    priceTierRows,
    presetFaq: {
      question: `Is Shopify cheaper than Etsy for sellers in ${preset.country}?`,
      answer: `Yes on per-transaction fees. In ${preset.country}, Etsy deducts a 6.5% transaction fee, ${preset.fees.processingPct}% payment processing, listing fees, and ${preset.fees.regulatoryPct}% regulatory fees, whereas Shopify Payments charges no marketplace commission.`,
    },
    extraFaqs: [
      {
        question: `How much more do ${preset.country} sellers keep on Shopify vs Etsy on a ${formatVal(samplePrice)} sale?`,
        answer: `On a ${formatVal(samplePrice)} order (+ ${formatVal(ship)} shipping), ${preset.country} sellers retain ${formatVal(shopifyNet - etsyRes.netProfit)} more per order on Shopify than on Etsy before marketing spend.`,
      },
      {
        question: `Should ${preset.country} sellers price higher on Etsy and TikTok Shop than on Shopify?`,
        answer: `Yes. Many ${preset.country} brands add a 10%–12% marketplace buffer on Etsy and TikTok Shop listings so net take-home matches their direct Shopify storefront price.`,
      },
    ],
  };
}

function buildPaymentPreset(presetId: string): PresetSeoData | null {
  const preset = PAYMENT_CURRENCY_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const tickets =
    preset.currency === "JPY"
      ? [10000, 50000, 100000, 500000]
      : preset.currency === "MXN"
      ? [2000, 10000, 20000, 50000]
      : [100, 500, 1000, 5000];

  const target = tickets[2];
  const res = comparePaymentProcessors({
    amount: target,
    currency: preset.id,
    transactionType: "checkout",
  });
  const intlRes = comparePaymentProcessors({
    amount: target,
    currency: preset.id,
    transactionType: "checkout",
    isInternational: true,
    currencyConversion: true,
  });

  const targetStr = formatPresetMoney(target, preset.currencySymbol, preset.currency);
  const stripeInvStr = formatPresetMoney(res.stripe.invoiceToReceiveTarget, preset.currencySymbol, preset.currency);
  const paypalInvStr = formatPresetMoney(res.paypal.invoiceToReceiveTarget, preset.currencySymbol, preset.currency);
  const stripeFeeStr = formatPresetMoney(res.stripe.feeOnCharge, preset.currencySymbol, preset.currency);
  const paypalFeeStr = formatPresetMoney(res.paypal.feeOnCharge, preset.currencySymbol, preset.currency);
  const stripeFixedStr = formatPresetMoney(res.stripe.fixedFee, preset.currencySymbol, preset.currency);
  const paypalFixedStr = formatPresetMoney(res.paypal.fixedFee, preset.currencySymbol, preset.currency);

  const priceTierRows: PresetPriceTierRow[] = tickets.map((t) => {
    const r = comparePaymentProcessors({ amount: t, currency: preset.id, transactionType: "checkout" });
    return {
      ticket: formatPresetMoney(t, preset.currencySymbol, preset.currency),
      fees: formatPresetMoney(r.stripe.feeOnCharge, preset.currencySymbol, preset.currency),
      payout: formatPresetMoney(r.paypal.feeOnCharge, preset.currencySymbol, preset.currency),
      effectiveRate: formatPresetMoney(r.stripe.invoiceToReceiveTarget, preset.currencySymbol, preset.currency),
      note: `+${formatPresetMoney(r.savingsOnDirectCharge, preset.currencySymbol, preset.currency)} ${r.recommended}`,
    };
  });

  const description = `Compare 2026 ${preset.country} (${preset.currency}) Stripe (${res.stripe.ratePct}% + ${stripeFixedStr}) vs. PayPal (${res.paypal.ratePct}% + ${paypalFixedStr}) checkout fees & invoice gross-up.`;

  return {
    presetId,
    presetLabel: `${preset.currency} (${preset.country})`,
    mappedCurrency: preset.id,
    title: `Stripe vs. PayPal Fee Calculator — ${preset.currency} (${preset.country})`,
    h1: `Stripe vs. PayPal Fee Calculator — ${preset.country} (${preset.currency})`,
    description: description.slice(0, 158),
    introSummary: `Pre-configured for ${preset.country} (${preset.currency}) merchant settlements: Stripe ${res.stripe.ratePct}% + ${stripeFixedStr} vs. PayPal ${res.paypal.ratePct}% + ${paypalFixedStr}.`,
    ratesSummary: [
      { label: `Stripe (${preset.currency})`, value: `${res.stripe.ratePct}% + ${stripeFixedStr}` },
      { label: `PayPal (${preset.currency})`, value: `${res.paypal.ratePct}% + ${paypalFixedStr}` },
      { label: `Gross-Up (${targetStr})`, value: `Stripe ${stripeInvStr}` },
      { label: "Lower Fee Winner", value: res.recommended },
    ],
    sampleWorkedExample: {
      label: `${targetStr} Client Invoice (${preset.country} Domestic Card)`,
      inputs: {
        "Target Payout": targetStr,
        "Payment Method": `${preset.currency} Domestic Card`,
      },
      result: {
        "Invoice Stripe": stripeInvStr,
        "Invoice PayPal": paypalInvStr,
        "Stripe Fee": stripeFeeStr,
      },
    },
    uniqueSectionTitle: `Stripe vs. PayPal ${preset.currency} Settlement & Invoice Gross-Up Guide (${preset.country})`,
    uniqueParagraphs: [
      `For merchants and freelancers settling in ${preset.currency} (${preset.country}), Stripe charges ${res.stripe.ratePct}% + ${stripeFixedStr} on domestic cards compared to PayPal's ${res.paypal.ratePct}% + ${paypalFixedStr} standard checkout rate.`,
      `On a ${targetStr} domestic ${preset.currency} payment, Stripe deducts ${stripeFeeStr} versus ${paypalFeeStr} on PayPal—saving ${formatPresetMoney(res.savingsOnDirectCharge, preset.currencySymbol, preset.currency)} on a single invoice with ${res.recommended}. Using the gross-up formula, billing ${stripeInvStr} via Stripe or ${paypalInvStr} via PayPal delivers an exact ${targetStr} net payout.`,
      `Cross-border ${preset.currency} invoices widen the gap further: enabling international cards + FX conversion lifts Stripe fees to ${formatPresetMoney(intlRes.stripe.feeOnCharge, preset.currencySymbol, preset.currency)} versus ${formatPresetMoney(intlRes.paypal.feeOnCharge, preset.currencySymbol, preset.currency)} on PayPal.`,
    ],
    priceTierColumns: ["Payment Size", "Stripe Fee", "PayPal Fee", "Stripe Gross-Up", "Net Savings"],
    priceTierRows,
    presetFaq: {
      question: `How much should I invoice in ${preset.currency} to receive ${targetStr} net via Stripe or PayPal?`,
      answer: `In ${preset.country} (${preset.currency}), to net ${targetStr} after domestic card fees, invoice ${stripeInvStr} via Stripe (${res.stripe.ratePct}% + ${stripeFixedStr}) or ${paypalInvStr} via PayPal (${res.paypal.ratePct}% + ${paypalFixedStr}).`,
    },
    extraFaqs: [
      {
        question: `Is Stripe or PayPal cheaper in ${preset.country} (${preset.currency})?`,
        answer: `For domestic ${preset.currency} card payments on a ${targetStr} invoice, ${res.recommended} saves ${formatPresetMoney(res.savingsOnDirectCharge, preset.currencySymbol, preset.currency)} per transaction (${stripeFeeStr} Stripe vs ${paypalFeeStr} PayPal).`,
      },
      {
        question: `What are international currency conversion fees for ${preset.currency} payments?`,
        answer: `Cross-border ${preset.currency} cards add ~1.5% international surcharge plus 1.0% FX conversion on Stripe vs 1.5% + 3.0%+ FX spread on PayPal, increasing a ${targetStr} transaction fee to ${formatPresetMoney(intlRes.stripe.feeOnCharge, preset.currencySymbol, preset.currency)} (Stripe) vs ${formatPresetMoney(intlRes.paypal.feeOnCharge, preset.currencySymbol, preset.currency)} (PayPal).`,
      },
    ],
  };
}

function buildEbayPreset(presetId: string): PresetSeoData | null {
  const preset = EBAY_CATEGORY_PRESETS.find((p) => p.id === presetId);
  if (!preset) return null;

  const meta = EBAY_DISPLAY_NAMES[presetId] || { label: presetId, samplePrice: 50, sampleCogs: 15 };
  const sampleShipping = 6;
  const res = calculateEbayFees({
    salePrice: meta.samplePrice,
    shippingCharged: 0,
    category: preset.id,
    storeTier: "none",
    itemCost: meta.sampleCogs,
    shippingCost: sampleShipping,
  });
  const storeRes = calculateEbayFees({
    salePrice: meta.samplePrice,
    shippingCharged: 0,
    category: preset.id,
    storeTier: "store",
    itemCost: meta.sampleCogs,
    shippingCost: sampleShipping,
  });
  const promotedRes = calculateEbayFees({
    salePrice: meta.samplePrice,
    shippingCharged: 0,
    category: preset.id,
    storeTier: "none",
    promotedListingPct: 5,
    itemCost: meta.sampleCogs,
    shippingCost: sampleShipping,
  });

  const baseRate = preset.id === "sneakers" ? "8% ($150+) / 13.6%" : `${preset.fees.ratePct}%`;
  const storeRate = preset.id === "sneakers" ? "8% ($150+) / 12.7%" : `${preset.fees.storeRatePct}%`;
  const fixedLabel = preset.id === "sneakers" && meta.samplePrice >= 150 ? "$0 (waived $150+)" : "$0.30 / $0.40";

  const tickets =
    preset.id === "watches" || preset.id === "guitars"
      ? [250, 600, 1500, 5000]
      : preset.id === "sneakers"
      ? [100, 150, 220, 400]
      : [25, 50, 100, 250];

  const priceTierRows: PresetPriceTierRow[] = tickets.map((t) => {
    const noStore = calculateEbayFees({ salePrice: t, category: preset.id, storeTier: "none" });
    const withStore = calculateEbayFees({ salePrice: t, category: preset.id, storeTier: "store" });
    const saved = noStore.totalFees - withStore.totalFees;
    return {
      ticket: `$${t.toFixed(2)}`,
      fees: `$${noStore.totalFees.toFixed(2)}`,
      payout: `$${noStore.ebayPayout.toFixed(2)}`,
      effectiveRate: `${noStore.effectiveFeePct.toFixed(1)}%`,
      note: saved > 0 ? `$${withStore.totalFees.toFixed(2)} w/ Store` : `Same w/ Store`,
    };
  });

  const title = `eBay Fee Calculator: ${meta.label} (2026)`;
  const rawDesc = `2026 US eBay ${meta.label} fee calculator: ${baseRate} final value fee (${storeRate} store) + ${fixedLabel} per-order fee, promoted ads & net payout math.`;
  const description = rawDesc.slice(0, 158);

  return {
    presetId,
    presetLabel: meta.label,
    title: title.length > 65 ? `eBay ${meta.label} Fee Calculator 2026` : title,
    h1: `eBay Fee Calculator — ${meta.label} (2026)`,
    description,
    introSummary: `Pre-configured for 2026 US eBay ${meta.label} orders: ${baseRate} Final Value Fee (${storeRate} Basic+ Store) + ${fixedLabel} fixed fee per order.`,
    ratesSummary: [
      { label: "Standard FVF", value: baseRate },
      { label: "Basic+ Store FVF", value: storeRate },
      { label: "Per-Order Fixed Fee", value: fixedLabel },
      { label: "Sample Payout", value: `$${res.ebayPayout.toFixed(2)} on $${meta.samplePrice}` },
    ],
    sampleWorkedExample: {
      label: `${meta.label} ($${meta.samplePrice.toFixed(2)} Sale, $${meta.sampleCogs.toFixed(2)} COGS, $${sampleShipping.toFixed(2)} Postage)`,
      inputs: {
        "Sale Price": `$${meta.samplePrice.toFixed(2)}`,
        "COGS + Postage": `$${(meta.sampleCogs + sampleShipping).toFixed(2)}`,
        Category: meta.label,
      },
      result: {
        "Sale Price": `$${meta.samplePrice.toFixed(2)}`,
        "eBay Fees": `$${res.totalFees.toFixed(2)}`,
        "eBay Payout": `$${res.ebayPayout.toFixed(2)}`,
        "Net Profit": `$${res.netProfit.toFixed(2)} (${res.netMarginPct.toFixed(1)}%)`,
      },
    },
    uniqueSectionTitle: `2026 US eBay ${meta.label} Seller Fees, Store Discounts & Margin Math`,
    uniqueParagraphs: [
      `On US ebay.com, ${meta.label} listings pay a ${baseRate} standard Final Value Fee (${storeRate} for Basic, Premium, Anchor, or Enterprise Store subscribers) plus a ${fixedLabel} fixed per-order fee ($0.30 for orders <=$10, $0.40 over $10).`,
      `On a $${meta.samplePrice.toFixed(2)} ${meta.label} order without an eBay Store ($${meta.sampleCogs.toFixed(2)} COGS, $${sampleShipping.toFixed(2)} postage), total fees come to $${res.totalFees.toFixed(2)} (${res.effectiveFeePct.toFixed(1)}%), leaving $${res.ebayPayout.toFixed(2)} payout and $${res.netProfit.toFixed(2)} net profit (${res.netMarginPct.toFixed(1)}% margin). ${storeRes.totalFees < res.totalFees ? `Upgrading to a Basic Store reduces fees on this order to $${storeRes.totalFees.toFixed(2)}, saving $${(res.totalFees - storeRes.totalFees).toFixed(2)} per sale.` : `Basic Store subscriptions maintain this same variable rate in ${meta.label}, though Store sellers still unlock larger monthly zero-insertion-fee quotas.`}`,
      `Adding a 5% Promoted Listings Standard ad rate raises total eBay fees on that $${meta.samplePrice.toFixed(2)} order to $${promotedRes.totalFees.toFixed(2)} (${promotedRes.effectiveFeePct.toFixed(1)}%). Remember that eBay calculates both FVF % and Promoted Listings % on the buyer's full payment including shipping and state sales tax.`,
    ],
    priceTierColumns: ["Order Total", "No Store Fees", "No Store Payout", "Effective %", "Basic+ Store Fees"],
    priceTierRows,
    presetFaq: {
      question: `What is the 2026 eBay final value fee for ${meta.label}?`,
      answer: `On US ebay.com, ${meta.label} carries a ${baseRate} standard Final Value Fee (${storeRate} for Basic+ Store subscribers) assessed on item price + buyer shipping + sales tax, plus a ${fixedLabel} fixed per-order fee.`,
    },
    extraFaqs: [
      {
        question: `How much does eBay pay out on a $${meta.samplePrice.toFixed(2)} ${meta.label} sale?`,
        answer: `On a $${meta.samplePrice.toFixed(2)} ${meta.label} order with free shipping (no Store, no Promoted Ads), eBay deducts $${res.totalFees.toFixed(2)} in fees and deposits $${res.ebayPayout.toFixed(2)} before your COGS and carrier label costs.`,
      },
      {
        question: `Does a Starter eBay Store reduce fees in ${meta.label}?`,
        answer: `No. Starter Store subscriptions use the same ${baseRate} Final Value Fee as non-store sellers; you need a Basic Store or higher to unlock Store-discounted fee tiers.`,
      },
    ],
  };
}

export function getPresetSeoData(toolSlug: string, presetId?: string): PresetSeoData | null {
  if (!presetId) return null;
  const normalized = presetId.toLowerCase();

  switch (toolSlug) {
    case "etsy-fee-calculator":
      return buildEtsyPreset(normalized);
    case "pod-profit-calculator":
      return buildPodPreset(normalized);
    case "tiktok-shop-fee-calculator":
      return buildTikTokPreset(normalized);
    case "shopify-profit-calculator":
      return buildShopifyPreset(normalized);
    case "etsy-vs-shopify-vs-tiktok-shop-calculator":
      return buildComparisonPreset(normalized);
    case "stripe-vs-paypal-fee-calculator":
      return buildPaymentPreset(normalized);
    case "ebay-fee-calculator":
      return buildEbayPreset(normalized);
    default:
      return null;
  }
}
