export interface GuideSection {
  title: string;
  id: string;
  content: string[];
}

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideDetail {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  metaDescription: string;
  primaryToolSlug: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  sources?: GuideSource[];
}

export const DETAILED_GUIDES: Record<string, GuideDetail> = {
  "how-to-calculate-etsy-fees-2026": {
    slug: "how-to-calculate-etsy-fees-2026",
    title: "How to Calculate Etsy Fees in 2026 (Complete Seller Breakdown)",
    subtitle: "A step-by-step master guide to understanding listing fees, the 6.5% transaction commission, payment processing rates by country, regulatory operating fees, and Offsite Ads tiers.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-01T00:00:00Z",
    updatedAt: "2026-11-23T00:00:00Z",
    readTime: "8 min read",
    metaDescription: "Master the complete Etsy fee schedule in 2026. Calculate exact net profit after listing, transaction, payment processing, regulatory, and Offsite Ads deductions.",
    primaryToolSlug: "etsy-fee-calculator",
    sections: [
      {
        id: "why-fees-matter",
        title: "1. Why Sellers Get Caught Off-Guard by Etsy Fees",
        content: [
          "Many new Etsy sellers believe their only cost is Etsy's advertised 6.5% transaction fee and the $0.20 listing fee. However, once you tally customer shipping charges, localized payment processing surcharges, regulatory operating fees, and mandatory Offsite Advertising commissions, total Etsy deductions frequently reach 18% to 25% of your gross customer checkout total.",
          "Failing to calculate these blended percentages before setting your retail prices is one of the leading causes of negative margins in handmade and vintage e-commerce.",
        ],
      },
      {
        id: "listing-fees",
        title: "2. The $0.20 Listing Fee & Renewal Rules",
        content: [
          "Etsy charges $0.20 USD for every item listed or renewed. A listing remains active for four months or until it sells.",
          "When a multi-quantity listing sells, Etsy automatically renews the listing for another four months, deducting another $0.20 listing renewal fee. If a buyer purchases three quantities of an item in a single order, you will be charged $0.20 for the initial listing plus two $0.20 renewal fees for the additional two units sold.",
        ],
      },
      {
        id: "transaction-fees",
        title: "3. The 6.5% Transaction Commission (Including Shipping)",
        content: [
          "Etsy takes a 6.5% transaction commission on the total gross amount charged to the buyer. This is a critical distinction: the 6.5% applies not just to the item retail price, but also to whatever shipping fee you charge the customer.",
          "If you sell a ceramic bowl for $30.00 and charge $10.00 for express shipping, Etsy's 6.5% fee applies to the entire $40.00 order value ($2.60 fee). If you offer optional gift wrapping for $5.00, the 6.5% applies to that as well.",
        ],
      },
      {
        id: "payment-processing",
        title: "4. Country-Specific Etsy Payments Processing Fees",
        content: [
          "Payment processing fees cover merchant credit card settlement and vary by the seller's registered bank country. In the United States, Etsy charges 3% + $0.25 per transaction. In the United Kingdom, the fee is 4% + £0.20. In Canada, it is 3% + CA$0.25, while European nations like Germany, France, and Italy charge 4% + €0.30.",
          "Like the transaction fee, the payment processing percentage applies to the entire order total (item price + buyer shipping charge).",
        ],
      },
      {
        id: "regulatory-fees",
        title: "5. Regulatory Operating Fees in Selected Countries",
        content: [
          "In several countries, Etsy assesses an additional 'Regulatory Operating Fee' to offset local digital service taxes and compliance costs. Etsy announced revised rates on 22 April 2026 (effective 22 June 2026), citing that 'the cost of doing business in many countries increased with new regulations in those countries.'",
          "Crucially, the fee base is charged on the combined item price plus shipping cost and optional gift wrap (and personalization costs, if applicable). The current verified schedule by seller bank country is:",
          "• United Kingdom: 0.48% (adjusted from 0.32%)",
          "• France: 1.14% (adjusted from 0.47%)",
          "• Italy: 0.80% (adjusted from 0.32%)",
          "• Spain: 0.88% (updated from legacy 0.40% rate)",
          "• Türkiye: 1.67% (updated from legacy 2.07% rate)",
          "• Canada: 0.50% (new regulatory fee schedule)",
          "• Hungary: 1.97% (new regulatory fee schedule)",
          "• Vietnam: 1.24% (new regulatory fee schedule)",
          "• India: 0.05% (new regulatory fee schedule)",
          "United States sellers remain exempt (0.00%) as the US does not assess digital services taxes triggering this surcharge. Sellers in affected countries must factor these statutory rates into their profit margins alongside standard transaction and payment processing costs.",
        ],
      },
      {
        id: "offsite-ads",
        title: "6. The 12% to 15% Etsy Offsite Ads Dilemma",
        content: [
          "Etsy advertises seller listings across Google, Facebook, Instagram, Pinterest, and Bing through its Offsite Ads program. When a buyer clicks an external ad and purchases from your shop within 30 days, Etsy deducts an Offsite Ads fee on that order.",
          "Etsy structures this advertising fee into two distinct tiers based on your shop's gross revenue over the trailing 365-day period:",
          "• Under $10,000 USD Annual Sales: 15.0% fee on attributed orders. Participation is optional — newer and smaller shops have the freedom to opt out anytime in shop settings if margins are tight.",
          "• $10,000 USD or More Annual Sales: 12.0% fee on attributed orders. Etsy provides a 3% volume discount as an established seller reward, but enrollment becomes permanently mandatory for the lifetime of the shop (no opt-out permitted, even if sales subsequently drop below $10k).",
          "Fee Cap Protection: Etsy strictly caps the maximum Offsite Ads fee at $100.00 USD per order, regardless of the total item price.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Etsy charge fees if my item does not sell?",
        answer: "Yes. You are charged the $0.20 listing fee upon publishing the listing, which covers a 4-month period regardless of whether a sale occurs.",
      },
      {
        question: "Is offering Free Shipping cheaper on Etsy fees?",
        answer: "Mathematically, the fee total is identical. A $35 item with free shipping incurs the same 6.5% transaction and 3% + $0.25 payment fee as a $30 item with $5 shipping. However, items with free shipping often rank higher in Etsy's search algorithm.",
      },
      {
        question: "How can I calculate my exact Etsy payout?",
        answer: "Use our interactive Etsy Fee Calculator above to enter your selling price, shipping fee, country, and Offsite Ads status to see an instant itemized breakdown.",
      },
    ],
    sources: [
      {
        label: "Etsy Help: Fees and Taxes for Selling on Etsy",
        url: "https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy",
      },
      {
        label: "Etsy Help: Payment Processing Fees",
        url: "https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy",
      },
      {
        label: "Etsy Help: Regulatory Operating Fee Schedule",
        url: "https://help.etsy.com/hc/en-us/articles/1500011073202-What-is-a-Regulatory-Operating-Fee",
      },
      {
        label: "Etsy Help: How Offsite Ads Work",
        url: "https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work",
      },
    ],
  },

  "etsy-vs-shopify-vs-tiktok-shop-comparison": {
    slug: "etsy-vs-shopify-vs-tiktok-shop-comparison",
    title: "Etsy vs. Shopify vs. TikTok Shop: Which Platform Leaves Higher Margins?",
    subtitle: "A head-to-head profit margin analysis across the three dominant e-commerce channels in 2026. Discover real net payouts factoring in hidden merchant costs, ad spends, and buyer traffic.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-05T00:00:00Z",
    updatedAt: "2026-11-05T00:00:00Z",
    readTime: "10 min read",
    metaDescription: "Comprehensive 2026 comparison: Etsy vs Shopify vs TikTok Shop seller fees, net margins, customer acquisition economics, and long-term profitability.",
    primaryToolSlug: "etsy-vs-shopify-vs-tiktok-shop-calculator",
    sections: [
      {
        id: "overview",
        title: "1. The 2026 E-Commerce Channel Landscape",
        content: [
          "Modern sellers are no longer confined to a single sales channel. Successful brands often test new products on Etsy, scale paid ads on an independent Shopify storefront, and drive viral social purchases through TikTok Shop.",
          "However, each platform operates under fundamentally different economic models. Etsy offers built-in search traffic with high percentage cuts (12-25%). Shopify offers near-zero platform fees (2.9% + $0.30) but requires you to pay for 100% of your customer acquisition. TikTok Shop pairs massive video discovery with 5-6% category commissions and creator affiliate payouts.",
        ],
      },
      {
        id: "unit-economics",
        title: "2. Real Net Payout Comparison on a $50 Product",
        content: [
          "Consider a seller pricing an apparel item at $50.00 with $12.00 product manufacturing cost and $5.00 buyer shipping charge:",
          "On Shopify (using native Shopify Payments at 2.9% + $0.30): Total processing fee is $1.90. The seller receives $53.10 net payout. Subtracting $17.00 COGS and fulfillment leaves $36.10 net profit (65.6% margin).",
          "On Etsy (US seller, 6.5% transaction + 3% + $0.25 payment + $0.20 listing): Total fees are $5.68. The seller receives $49.32 net payout, leaving $32.32 net profit (58.8% margin).",
          "On TikTok Shop (6% apparel referral fee + 10% creator affiliate commission): Total platform and affiliate fees are $8.00. The seller receives $47.00 net payout, leaving $30.00 net profit (54.5% margin).",
        ],
      },
      {
        id: "strategic-recommendation",
        title: "3. The Optimal Multi-Channel Growth Strategy",
        content: [
          "Phase 1: Start on Etsy or TikTok Shop to validate product demand without upfront ad spend.",
          "Phase 2: Once you achieve product-market fit, migrate repeat customers to a dedicated Shopify storefront using package inserts and email newsletters to capture 10% to 15% higher profit margins.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Shopify always cheaper than Etsy?",
        answer: "Shopify is cheaper on per-transaction fees. However, Shopify has a monthly subscription ($39/mo for Basic) and provides zero organic search traffic. If you do not have an existing audience or marketing funnel, Etsy's built-in marketplace traffic is often more cost-effective for beginners.",
      },
      {
        question: "Can I connect my Shopify store to TikTok Shop?",
        answer: "Yes, the official TikTok Shop app for Shopify allows you to synchronize your product catalog, inventory, and order fulfillment directly while paying TikTok's standard category referral fee.",
      },
    ],
    sources: [
      {
        label: "Etsy Help: Fees and Taxes for Selling on Etsy",
        url: "https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy",
      },
      {
        label: "Shopify Pricing & Card Processing Rates",
        url: "https://www.shopify.com/pricing",
      },
      {
        label: "TikTok Shop Academy (US Seller University)",
        url: "https://seller-us.tiktok.com/university/",
      },
    ],
  },

  "pod-pricing-strategy-offsite-ads": {
    slug: "pod-pricing-strategy-offsite-ads",
    title: "Print-on-Demand Pricing Strategy: Avoiding Hidden Offsite Ads Losses",
    subtitle: "How to price POD apparel, drinkware, and canvas art to protect healthy 30%+ profit margins against base printing spikes, fulfillment shipping, and marketplace ad deductions.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-10T00:00:00Z",
    updatedAt: "2026-11-10T00:00:00Z",
    readTime: "7 min read",
    metaDescription: "Learn how to price print-on-demand products for maximum profit. Formulas for Gildan 5000, Bella+Canvas 3001, mugs, and posters factoring in platform fees.",
    primaryToolSlug: "pod-profit-calculator",
    sections: [
      {
        id: "pod-cost-structure",
        title: "1. The Anatomy of a Print-on-Demand Transaction",
        content: [
          "Print-on-demand allows entrepreneurs to launch merchandise without holding physical inventory. However, because production is handled unit-by-unit by third-party print providers (like Printify, Gelato, or Printful), your base unit cost is considerably higher than bulk manufacturing.",
          "A classic Bella+Canvas 3001 t-shirt typically costs $8.50 to $10.50 to print, plus $4.00 to $5.50 for standard domestic shipping. If you price that t-shirt at $22.00 on Etsy, platform fees ($3.30) combined with base printing ($14.00) leave you with less than $4.70 in real profit.",
        ],
      },
      {
        id: "margin-rules",
        title: "2. The 40% Minimum Gross Margin Rule",
        content: [
          "To build a resilient POD business, target a minimum 40% gross margin before paid advertising. Formula: `Retail Price >= (Base Print Cost + Shipping Cost) / 0.60`.",
          "For a hoodie with a $22.00 base print and $7.00 shipping cost (total production cost of $29.00), your minimum retail price should be $48.33 to maintain safety against unexpected returns or Offsite Ads deductions.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best print-on-demand product for high margins?",
        answer: "Heavyweight hoodies, canvas wall art, and embroidered tote bags consistently command higher perceived value and 45%+ net margins compared to standard basic t-shirts.",
      },
    ],
    sources: [
      {
        label: "Etsy Help: How Offsite Ads Work",
        url: "https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work",
      },
      {
        label: "Printify Catalog & Fulfillment Pricing",
        url: "https://printify.com/app/products",
      },
      {
        label: "Shopify Pricing & Transaction Fees",
        url: "https://www.shopify.com/pricing",
      },
    ],
  },

  "pass-payment-processing-fees-to-clients": {
    slug: "pass-payment-processing-fees-to-clients",
    title: "How to Pass Payment Processing Fees to Clients Without Losing Deals",
    subtitle: "The mathematical gross-up formula explained: how freelancers, consultants, and agencies can quote invoice amounts so Stripe and PayPal merchant deductions equal zero out-of-pocket loss.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-12T00:00:00Z",
    updatedAt: "2026-11-12T00:00:00Z",
    readTime: "6 min read",
    metaDescription: "Master the payment processing gross-up formula. Learn how to calculate client invoices to receive your exact target deposit after Stripe or PayPal deductions.",
    primaryToolSlug: "stripe-vs-paypal-fee-calculator",
    sections: [
      {
        id: "the-math-trap",
        title: "1. The Common Percentage Mistake Freelancers Make",
        content: [
          "When a freelancer agrees on a $1,000 project fee and knows Stripe charges 2.9% + $0.30, a common instinct is to simply add 2.9% to the invoice ($1,029.00).",
          "However, Stripe applies its 2.9% fee to the new gross amount ($1,029.00 * 2.9% = $29.84 + $0.30 = $30.14). The freelancer receives $998.86—falling short of their desired $1,000 net target.",
        ],
      },
      {
        id: "gross-up-formula",
        title: "2. The Exact Mathematical Gross-Up Formula",
        content: [
          "To guarantee you receive your exact net payment, use the reverse gross-up formula:",
          "`Invoice Amount = (Target Net Amount + Fixed Processing Fee) / (1 - (Percentage Rate / 100))`",
          "For a $1,000 US domestic credit card transaction on Stripe (2.9% + $0.30): `($1,000 + $0.30) / (1 - 0.029) = $1,000.30 / 0.971 = $1,030.18`.",
          "When the client pays $1,030.18, Stripe deducts ($1,030.18 * 2.9% = $29.88 + $0.30 = $30.18), leaving you with exactly $1,000.00.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it legal to surcharge credit card processing fees?",
        answer: "In most US states and international jurisdictions, merchant surcharging is legal provided you disclose the fee clearly prior to payment and do not surcharge more than your actual processing cost.",
      },
    ],
    sources: [
      {
        label: "Stripe Pricing & Merchant Card Rates",
        url: "https://stripe.com/pricing",
      },
      {
        label: "PayPal US Commercial Merchant Fees",
        url: "https://www.paypal.com/us/webapps/mpp/merchant-fees",
      },
    ],
  },

  "how-much-does-etsy-take-from-a-25-dollar-sale": {
    slug: "how-much-does-etsy-take-from-a-25-dollar-sale",
    title: "How Much Does Etsy Take From a $25 Sale?",
    subtitle: "Etsy takes $2.83 from a $25 sale in the US: a $0.20 listing fee, a $1.63 transaction fee, and a $1.00 payment processing fee. That is 11.3% of the sale price, before your product cost.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-28T00:00:00Z",
    updatedAt: "2026-11-28T00:00:00Z",
    readTime: "10 min read",
    metaDescription: "Etsy takes $2.83 from a $25 US sale: $0.20 listing, $1.63 transaction, and $1.00 processing. Full breakdown with shipping, Offsite Ads & UK/EU.",
    primaryToolSlug: "etsy-fee-calculator",
    sections: [
      {
        id: "short-answer",
        title: "1. The Short Answer",
        content: [
          "Etsy takes $2.83 from a $25 sale in the United States. That is 11.3% of the sale price, before your product cost.",
          "• Listing fee: $0.20 flat per listing.",
          "• Transaction fee: 6.5% of $25 = $1.63.",
          "• Payment processing fee: 3.0% of $25 + $0.25 = $1.00.",
          "• Total Etsy fees: $2.83. You keep $25.00 - $2.83 = $22.17 before product cost.",
          "If the item cost you $8.00 to make or buy, you keep $14.17, or 56.7% of the sale price. The rest goes to Etsy fees ($2.83) and your product cost ($8.00).",
        ],
      },
      {
        id: "four-fees",
        title: "2. The Four Etsy Fees, Explained",
        content: [
          "Etsy does not take one flat cut. It takes three separate fees on every US sale, plus a fourth for some sellers.",
          "Listing fee: $0.20. You pay this when you publish a listing, and again each time the item sells and the listing renews. It is the same $0.20 at any price.",
          "Transaction fee: 6.5%. Etsy takes 6.5% of the total amount the buyer pays for the item, including shipping and gift wrap. On a $25 sale with no shipping charged, that is $25.00 x 6.5% = $1.625, rounded to $1.63.",
          "Payment processing fee: 3.0% + $0.25. This is what Etsy charges for handling the payment. On a $25 sale, 3.0% is $0.75, plus the $0.25 fixed charge, for a total of $1.00.",
          "Regulatory Operating Fee: 0% for US sellers. This fee applies only to sellers in certain other countries. US sellers pay nothing here. Non-US sellers pay a percentage that depends on their country, and the rates changed on 22 June 2026.",
        ],
      },
      {
        id: "step-by-step",
        title: "3. The $25 Sale, Step by Step",
        content: [
          "Here is the full calculation for a $25 handmade item sold in the US, with free shipping and no gift wrap.",
          "Listing fee: $0.20. Transaction fee: $25.00 x 6.5% = $1.63. Payment processing fee: ($25.00 x 3.0%) + $0.25 = $0.75 + $0.25 = $1.00.",
          "Total fees: $0.20 + $1.63 + $1.00 = $2.83. Deposit to your bank: $25.00 - $2.83 = $22.17. Profit after an $8.00 product cost: $22.17 - $8.00 = $14.17 (56.7%).",
          "The effective fee rate on a $25 sale is 11.3%. That rate is not fixed. It rises on cheaper items and falls on more expensive ones, because the $0.20 listing fee and the $0.25 processing charge stay the same whatever the price.",
        ],
      },
      {
        id: "scaling",
        title: "4. $50 and $100 Sales",
        content: [
          "The same three fees apply at any price. On a $50 sale: listing $0.20 + transaction $3.25 + processing $1.75 = $5.20 in total fees, or 10.4% of the sale. You keep $44.80, and profit $24.80 with a $20 product cost.",
          "On a $100 sale: listing $0.20 + transaction $6.50 + processing $3.25 = $9.95 in total fees, just under 10%. You keep $90.05, and profit $50.05 with a $40 product cost.",
          "As the price rises, the fixed $0.20 and $0.25 charges matter less, so the effective rate drops toward 9.5%. The pattern is clear: low-priced items carry the highest effective fee rate.",
          "On a $10 sale, the fees are $0.20 + $0.65 + $0.55 = $1.40, or 14% of the price. On a $5 sale, they are $0.20 + $0.33 + $0.40 = $0.93, or 18.6%. If most of your listings are under $10, bundling items into higher-priced sets is one of the fastest ways to keep more of each sale.",
        ],
      },
      {
        id: "shipping",
        title: "5. What Etsy Charges on Shipping",
        content: [
          "Etsy charges its transaction fee and its payment processing fee on the shipping amount the buyer pays, not just on the item price. The listing fee is flat, so shipping does not change it. The regulatory fee, where it applies, also uses the shipping-inclusive total.",
          "Example: you sell a $30 item and charge $10 for shipping. The buyer pays $40, and the fees are calculated on $40: listing $0.20 + transaction $40.00 x 6.5% = $2.60 + processing ($40.00 x 3.0%) + $0.25 = $1.45, for a total of $4.25. You keep $40.00 - $4.25 = $35.75, before the cost of the item and the actual postage you pay.",
          "Free shipping does not remove this cost. If you offer free shipping, the shipping cost sits inside your item price, and Etsy still takes 6.5% plus 3% on the whole amount. Price with the full total in mind.",
        ],
      },
      {
        id: "offsite-ads",
        title: "6. Offsite Ads: When Etsy Takes Another 15% or 12%",
        content: [
          "Offsite Ads is Etsy's advertising program. Etsy shows your listings in ads on Google, Facebook, Instagram, and Pinterest. If a buyer clicks one of those ads and buys from your shop within 30 days, Etsy takes an extra advertising fee on that order.",
          "The rate depends on how much your shop sold in the trailing 12 months. Under $10,000 in trailing 12-month sales: the Offsite Ads fee is 15% of the order total, and participation is optional. You can opt out in Shop Manager under Settings, then Offsite Ads.",
          "$10,000 or more in trailing 12-month sales: the Offsite Ads fee is 12% of the order total, and participation is mandatory for life. Once your shop crosses $10,000, you stay enrolled even if your sales later drop below $10,000.",
          "The Offsite Ads fee is capped at $100 per order. At 15%, the cap starts to apply on orders over about $667. The attribution window is 30 days from the ad click.",
          "What this does to a $25 sale: if it came through an Offsite Ad and your shop is under $10,000, the ad fee is $25.00 x 15% = $3.75. Total fees become $2.83 + $3.75 = $6.58. After an $8.00 product cost, you keep $25.00 - $6.58 - $8.00 = $10.42, instead of $14.17.",
          "On a $100 Offsite Ads sale at 12%, the ad fee is $12.00. Total fees are $9.95 + $12.00 = $21.95. After a $40.00 product cost, you keep $100.00 - $21.95 - $40.00 = $38.05, instead of $50.05.",
          "Offsite Ads can bring sales you would not have made otherwise, but the fee is large. Check your Etsy stats to see how many of your sales are attributed to Offsite Ads, and whether those orders stay profitable after the extra cut.",
        ],
      },
      {
        id: "non-us",
        title: "7. Non-US Sellers: the Regulatory Operating Fee",
        content: [
          "If you sell on Etsy from outside the US, you also pay a Regulatory Operating Fee, charged on the item price plus shipping plus gift wrap. Etsy changed the whole schedule on 22 June 2026, and the rate depends on your country.",
          "• United Kingdom: 0.48%. • France: 1.14%. • Italy: 0.80%. • Spain: 0.88%. • Turkiye: 1.67%. • Canada: 0.50%. • Hungary: 1.97%. • India: 0.05%. • Vietnam: 1.24%. • United States: 0.00% (exempt). Germany and Australia are also exempt at 0%.",
          "UK seller, £12 order, no shipping: listing £0.20 + transaction 6.5% = £0.78 + UK payment processing 4.0% + £0.20 = £0.68 + regulatory fee 0.48% = £0.06. Total fees: £1.72, or 14.3% of the order. Net deposit: £12.00 - £1.72 = £10.28.",
          "France seller, €50 item + €5 shipping: listing €0.20 + transaction 6.5% of €55 = €3.58 + French payment processing 4.0% + €0.30 = €2.50 + regulatory fee 1.14% of €55 = €0.63. Total fees: €6.91, or 12.6% of the order. Net deposit: €55.00 - €6.91 = €48.09.",
          "Payment processing rates also differ by country. The UK pays 4.0% + £0.20, France, Italy, Spain, and Hungary pay 4.0% + €0.30, Turkiye pays 6.5% + 14 TRY, Canada pays 3.0% + CA$0.25, and India pays 5.0% + ₹25.",
          "If your calculator still shows the old regulatory rates, such as UK 0.32% or France 0.47%, it is out of date. Many older calculators also show Spain at 0.40% and Turkiye at 2.07%, which were the original 2021 rates. Always check against Etsy's own help pages.",
        ],
      },
      {
        id: "keep-more",
        title: "8. How to Keep More of Each Sale",
        content: [
          "You cannot change Etsy's rates, but you can change the math around them.",
          "Raise your average order value. The fixed $0.20 listing fee and $0.25 processing charge punish small orders. A $5 sale loses 18.6% to fees, while a $50 sale loses 10.4%. Bundles and sets push orders into the cheaper range.",
          "Price gift wrap to cover its own fees. Etsy charges the 6.5% transaction fee, the processing fee, and the regulatory fee on gift wrap too. On a UK order, the total deduction on a gift wrap add-on is about 11%. A £4.00 gift wrap charge loses about £0.44 to fees before you buy paper and ribbon.",
          "Watch your Offsite Ads attribution. If a large share of your orders comes through Offsite Ads, the 15% or 12% fee may be your biggest cost after materials. Shops under $10,000 can opt out, so run the numbers first.",
          "Recalculate after every rate change. Etsy changed its regulatory rates in June 2026, and processing rates differ by country. Re-check your margins twice a year against the live rates.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Etsy charge fees on shipping?",
        answer: "Yes. The 6.5% transaction fee and the 3.0% + $0.25 processing fee are both calculated on the item price plus shipping. On a $30 item with $10 shipping, the fees are $4.25.",
      },
      {
        question: "Is Etsy Offsite Ads optional?",
        answer: "It is optional only if your shop sold under $10,000 in the trailing 12 months. At $10,000 or more, enrolment is mandatory for life at 12% per attributed order, capped at $100.",
      },
      {
        question: "Why is the fee percentage higher on cheap items?",
        answer: "Because the $0.20 listing fee and the $0.25 processing charge are fixed. They take a bigger slice of a $5 sale (18.6% total) than of a $50 sale (10.4% total).",
      },
      {
        question: "Do US sellers pay the Regulatory Operating Fee?",
        answer: "No. US sellers are exempt at 0%. The fee applies to sellers in the UK, France, Italy, Spain, Turkiye, Canada, Hungary, India, and Vietnam at the rates in the guide above.",
      },
      {
        question: "How do I calculate my exact Etsy fees?",
        answer: "Use the Etsy Fee Calculator on this site. Enter your item price, shipping, product cost, and country, and it applies the current rates, including the June 2026 regulatory schedule.",
      },
    ],
    sources: [
      {
        label: "Etsy Help: Fees and Taxes for Selling on Etsy",
        url: "https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy",
      },
      {
        label: "Etsy Help: What is a Regulatory Operating Fee?",
        url: "https://help.etsy.com/hc/en-us/articles/1500011073202-What-is-a-Regulatory-Operating-Fee",
      },
      {
        label: "Etsy Help: Payment Processing Fees for Selling on Etsy",
        url: "https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy",
      },
      {
        label: "Etsy Help: How Etsy's Offsite Ads Work",
        url: "https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work",
      },
    ],
  },

  "how-much-does-shopify-take-per-sale": {
    slug: "how-much-does-shopify-take-per-sale",
    title: "How Much Does Shopify Take Per Sale?",
    subtitle: "On the Shopify Basic plan with Shopify Payments, Shopify takes $1.75 from a $50 order and $3.20 from a $100 order. The card processing rate is 2.9% + $0.30 per online order, and there is no extra per-order platform fee.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-28T00:00:00Z",
    updatedAt: "2026-11-28T00:00:00Z",
    readTime: "9 min read",
    metaDescription: "Shopify takes $1.75 from a $50 order and $3.20 from a $100 order on Basic (2.9% + $0.30). Full fee breakdown, 2% gateway trap & plan math.",
    primaryToolSlug: "shopify-profit-calculator",
    sections: [
      {
        id: "short-answer",
        title: "1. The Short Answer",
        content: [
          "On the Shopify Basic plan with Shopify Payments, Shopify takes $1.75 from a $50 order and $3.20 from a $100 order. The card processing rate is 2.9% + $0.30 per online order.",
          "• $25 order: $1.03 processing fee. You keep $23.97. Profit with a $12 cost: $11.97.",
          "• $50 order: $1.75 processing fee. You keep $48.25. Profit with a $20 cost: $28.25.",
          "• $100 order: $3.20 processing fee. You keep $96.80. Profit with a $40 cost: $56.80.",
          "That is the per-order cost. On top of it, you pay the monthly plan: $39 a month on Basic when billed monthly, or $29 a month when billed yearly. There is no extra Shopify fee on an order when you use Shopify Payments. The 2.9% + $0.30 is the whole per-order charge.",
        ],
      },
      {
        id: "two-costs",
        title: "2. The Two Costs: Plan and Processing",
        content: [
          "Shopify charges you in two places, and sellers often mix them up.",
          "The monthly plan. Basic costs $39 a month billed monthly, or $29 a month billed yearly. The plan pays for your store, hosting, checkout, and admin. You pay it whether you sell one order or one thousand. Grow is $105 a month billed monthly, and Advanced is $399 a month billed monthly. Higher plans lower your card rate.",
          "The card processing fee. On Basic, Shopify Payments charges 2.9% + $0.30 for a standard online card payment in the US. There is no separate monthly fee for Shopify Payments itself, and no setup fee. The rate drops on higher plans: 2.7% + $0.30 on Grow, and 2.5% + $0.30 on Advanced. Premium cards cost more, about 3.5% + $0.30 on Basic.",
          "Shopify Payments also includes Shop Pay, Apple Pay, Google Pay, and other wallets at the same card rate. If you accept PayPal through Shopify Payments in the US, it is offered as PayPal Wallet at the same checkout.",
        ],
      },
      {
        id: "fifty-order",
        title: "3. The $50 Order, Step by Step",
        content: [
          "Here is the full calculation for a $50 order on the Basic plan with Shopify Payments.",
          "Card processing fee: $50.00 x 2.9% = $1.45, plus $0.30 = $1.75. Shopify platform fee on the order: $0.00 (Shopify Payments has no extra per-order fee). You keep: $50.00 - $1.75 = $48.25. Profit after a $20.00 product cost: $48.25 - $20.00 = $28.25 (56.5%).",
          "The effective processing rate on a $50 order is 3.5%, because the $0.30 fixed charge is a bigger slice of a small order. On a $100 order, the fee is $3.20, which is 3.2% of the order. On a $25 order, the fee is $1.03, which is 4.1% of the order. The fixed 30 cents is why small orders cost more per dollar.",
        ],
      },
      {
        id: "hundred-order",
        title: "4. The $100 Order, Step by Step",
        content: [
          "Card processing fee: $100.00 x 2.9% = $2.90, plus $0.30 = $3.20. Shopify platform fee on the order: $0.00. You keep: $100.00 - $3.20 = $96.80. Profit after a $40.00 product cost: $96.80 - $40.00 = $56.80 (56.8%).",
        ],
      },
      {
        id: "monthly-math",
        title: "5. The Monthly Math: What a Month of Sales Really Costs",
        content: [
          "Per-order fees are only half the picture. The $39 plan fee matters most when sales are low, and fades as volume grows.",
          "Example: you sell 20 orders of $50 in a month, with a $20 product cost on each order. Revenue: 20 x $50.00 = $1,000.00. Processing fees: 20 x $1.75 = $35.00. Plan fee: $39.00. Product cost: 20 x $20.00 = $400.00. Profit: $1,000.00 - $35.00 - $39.00 - $400.00 = $526.00.",
          "That is a 52.6% profit margin after all Shopify costs and product costs. At this volume, the plan fee ($39.00) costs slightly more than all the processing fees combined ($35.00). If you sold only 5 orders of $50 that month, the plan fee would be $39.00 against $8.75 in processing fees, and your profit would be $250.00 - $8.75 - $39.00 - $100.00 = $102.25. Low volume is where the monthly plan hurts most.",
        ],
      },
      {
        id: "external-gateway",
        title: "6. The External Gateway Trap: the Extra 2%",
        content: [
          "This is the most expensive mistake new Shopify sellers make. If you use a payment provider other than Shopify Payments, such as Stripe as a third-party gateway, Shopify adds a third-party transaction fee of 2% on the Basic plan, on top of what the gateway itself charges.",
          "On a $100 order with an external gateway charging 2.9% + $0.30: gateway fee $3.20 + Shopify third-party fee $2.00 = $5.20 total, instead of $3.20 with Shopify Payments. On a $50 order, the same setup costs $1.75 + $1.00 = $2.75, instead of $1.75. Over 100 orders of $50, the extra 2% costs you $100.00 a month for nothing.",
          "The third-party fee drops on higher plans: 1% on Grow, 0.6% on Advanced. But on Basic, the rule is simple. If Shopify Payments is available in your country, use it as your main gateway and you pay no third-party fee at all. Note that in the US, if Shopify Payments is available to you, Stripe is not offered as a separate gateway at all.",
        ],
      },
      {
        id: "payment-comparison",
        title: "7. Shopify Payments vs Stripe vs PayPal",
        content: [
          "A common question is whether Stripe or PayPal is cheaper than Shopify Payments. On a standard US domestic card, Shopify Payments and Stripe cost exactly the same, because Stripe's standard rate is also 2.9% + $0.30. PayPal costs more.",
          "• Shopify Payments (Basic): $1.03 on $25, $1.75 on $50, $3.20 on $100.",
          "• Stripe (standard US): $1.03 on $25, $1.75 on $50, $3.20 on $100.",
          "• PayPal (3.49% + $0.49): $1.36 on $25, $2.24 on $50, $3.98 on $100.",
          "PayPal costs $0.78 more than Shopify Payments on every $100 order. On 100 orders of $100, that is $78.00 a month extra. PayPal is still worth offering, because many buyers trust it and will not check out without it, but do not make it your only payment method. Use Shopify Payments as the default and offer PayPal alongside it.",
          "One more comparison: on a $100 order, Square charges 2.9% + $0.30 for online payments, the same as Shopify Payments, but Square is not a native Shopify checkout option, so routing through it would also trigger the 2% third-party fee.",
        ],
      },
      {
        id: "shopify-vs-etsy",
        title: "8. Shopify vs Etsy on a $50 Sale",
        content: [
          "Sellers often ask whether Etsy or Shopify keeps more of the same sale. On a $50 order with a $20 product cost:",
          "Etsy: listing $0.20 + transaction 6.5% ($3.25) + processing 3.0% + $0.25 ($1.75) = $5.20 in fees. You keep $50.00 - $5.20 - $20.00 = $24.80.",
          "Shopify (Basic, Shopify Payments): processing $1.75, no other per-order fee. You keep $50.00 - $1.75 - $20.00 = $28.25.",
          "Shopify keeps $3.45 more in your pocket on this order. But that ignores the $39 monthly plan, which Etsy does not charge, and it ignores Etsy's built-in traffic. Etsy brings buyers to your listings. Shopify brings none, so you pay for traffic yourself through ads or content. The honest comparison is per-order fees (Shopify wins) against traffic cost (Etsy includes it). If you already have your own audience, Shopify is cheaper per order. If you depend on marketplace search, Etsy's higher fee buys you the customers.",
        ],
      },
      {
        id: "upgrade-grow",
        title: "9. When to Upgrade to Grow",
        content: [
          "Grow lowers your online card rate from 2.9% to 2.7%, a saving of 0.2% per order, and lowers the third-party fee from 2% to 1%. But Grow costs $105 a month billed monthly, which is $66 more than Basic at $39.",
          "Break-even math: you save $0.10 on each $50 order (0.2% of $50). To cover the extra $66 a month, you need $66.00 / $0.10 = 660 orders of $50 a month. That is $33,000 in monthly sales. Below that volume, Basic is cheaper even with the higher card rate. Do not upgrade for the rate alone. Upgrade when you need Grow's extra features, such as more staff accounts or lower international rates, not to save 0.2%.",
          "The same logic applies to Advanced at $399 a month. The card rate drops to 2.5%, saving 0.4% per order against Basic, but the plan costs $360 more a month. At $50 average orders, that needs 1,800 orders a month to break even on rate alone.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does Shopify take per sale?",
        answer: "On the Basic plan with Shopify Payments, Shopify takes 2.9% + $0.30 per online order: $1.75 on a $50 order and $3.20 on a $100 order. There is no extra per-order platform fee. You also pay the $39 monthly plan.",
      },
      {
        question: "Is Shopify Payments cheaper than Stripe?",
        answer: "On a standard US domestic card, they cost the same: 2.9% + $0.30. Stripe is $3.20 on a $100 order, exactly like Shopify Payments on Basic. The difference is that using Stripe as a third-party gateway on Shopify adds Shopify's 2% third-party fee, making it $5.20 on a $100 order.",
      },
      {
        question: "What is the 2% Shopify fee?",
        answer: "It is the third-party transaction fee. If you use any payment gateway other than Shopify Payments, Shopify adds 2% of the order value on the Basic plan, 1% on Grow, and 0.6% on Advanced. It applies on top of the gateway's own fees.",
      },
      {
        question: "Does Shopify charge a fee on every sale even with Shopify Payments?",
        answer: "Shopify Payments itself charges the card processing fee (2.9% + $0.30 on Basic), but Shopify adds no separate per-order platform fee. The only other Shopify cost is your monthly plan.",
      },
      {
        question: "How do I calculate my exact Shopify fees?",
        answer: "Use the Shopify Profit Calculator on this site. Enter your order value, product cost, plan, and gateway, and it applies the current rates, including the third-party surcharge if you use an external gateway.",
      },
    ],
    sources: [
      {
        label: "Shopify Pricing & Card Processing Rates",
        url: "https://www.shopify.com/pricing",
      },
      {
        label: "Shopify Help: Shopify Payments",
        url: "https://help.shopify.com/en/manual/payments/shopify-payments",
      },
      {
        label: "Stripe Pricing (US Standard Card Rate)",
        url: "https://stripe.com/pricing",
      },
      {
        label: "PayPal US Commercial Merchant Fees",
        url: "https://www.paypal.com/us/webapps/mpp/merchant-fees",
      },
    ],
  },

  "tiktok-shop-fees-2026": {
    slug: "tiktok-shop-fees-2026",
    title: "TikTok Shop Fees for Sellers 2026",
    subtitle: "TikTok Shop takes $2.64 from a $30 sale in the US when no creator is involved. If a creator drives the sale at a 10% affiliate commission, TikTok takes $5.64. There is no setup fee, no monthly fee, and no listing fee.",
    author: "CalcDial Research Desk",
    publishedAt: "2026-11-28T00:00:00Z",
    updatedAt: "2026-11-28T00:00:00Z",
    readTime: "9 min read",
    metaDescription: "TikTok Shop charges a 6% referral fee plus 1.8% + $0.30 processing: $2.64 on $30, or $5.64 with 10% creator affiliate. Full 2026 fee breakdown.",
    primaryToolSlug: "tiktok-shop-fee-calculator",
    sections: [
      {
        id: "short-answer",
        title: "1. The Short Answer",
        content: [
          "TikTok Shop takes $2.64 from a $30 sale in the US when no creator is involved. If a creator drives the sale at a 10% affiliate commission, TikTok takes $5.64.",
          "• Referral fee: 6% of $30 = $1.80.",
          "• Payment processing fee: 1.8% of $30 + $0.30 = $0.84.",
          "• Creator affiliate commission: 10% of $30 = $3.00, only if a creator drives the sale.",
          "• Total without affiliate: $1.80 + $0.84 = $2.64. Total with 10% affiliate: $1.80 + $0.84 + $3.00 = $5.64.",
          "• You keep (before product cost): $30.00 - $2.64 = $27.36, or $30.00 - $5.64 = $24.36 with a 10% affiliate.",
          "There is no setup fee, no monthly fee, and no listing fee on TikTok Shop. You pay only when you sell. The affiliate commission is the variable that changes everything, because you set it yourself.",
        ],
      },
      {
        id: "three-fees",
        title: "2. The Three Fees, Explained",
        content: [
          "Referral fee: 6% for most categories. This is TikTok Shop's main commission, charged on the item price of every completed order. A few categories pay less: selected fine jewelry and pre-owned items pay 5%, and electronics pay 5% in the rate table used by this guide. The referral fee started at its current level on 1 April 2024. There is no separate platform fee on top of it.",
          "Payment processing fee: 1.8% + $0.30. This covers card and payment handling on each order. On a $30 sale, 1.8% is $0.54, plus the $0.30 fixed charge, for a total of $0.84.",
          "Creator affiliate commission: you set it, usually 10% to 20%. When a creator makes a video or goes live with your product and a buyer purchases through their link, the creator earns the commission rate you set for that product. TikTok does not set this rate. You do, product by product, and you can set different rates for different products. The typical range sellers use is 10% to 20%. You can set it as low as 1% or as high as 80%, but rates at the extremes either attract no creators or destroy your margin.",
        ],
      },
      {
        id: "thirty-sale",
        title: "3. The $30 Sale, Step by Step",
        content: [
          "Here is the full calculation for a $30 item sold in the US, with no creator involved: referral fee $30.00 x 6% = $1.80; payment processing fee ($30.00 x 1.8%) + $0.30 = $0.54 + $0.30 = $0.84; total fees $1.80 + $0.84 = $2.64; you keep $30.00 - $2.64 = $27.36.",
          "With a 10% creator affiliate, add $30.00 x 10% = $3.00. Total fees become $2.64 + $3.00 = $5.64. You keep $30.00 - $5.64 = $24.36.",
          "With a 20% creator affiliate, add $30.00 x 20% = $6.00. Total fees become $2.64 + $6.00 = $8.64. You keep $30.00 - $8.64 = $21.36.",
          "Now add a $10.00 product cost to see the real profit: no affiliate, $2.64 fees, $17.36 profit, 57.9% margin. 10% affiliate, $5.64 fees, $14.36 profit, 47.9% margin. 20% affiliate, $8.64 fees, $11.36 profit, 37.9% margin.",
          "Doubling the affiliate rate from 10% to 20% costs you exactly $3.00 more on this order, and cuts your profit by more than a fifth. The affiliate rate is the single biggest lever on your TikTok Shop margin.",
        ],
      },
      {
        id: "electronics",
        title: "4. Electronics: the 5% Referral Rate",
        content: [
          "Electronics pay a 5% referral fee instead of 6%. Here is a $100 electronics sale: referral fee $100.00 x 5% = $5.00; payment processing fee ($100.00 x 1.8%) + $0.30 = $1.80 + $0.30 = $2.10; total fees $5.00 + $2.10 = $7.10; you keep $100.00 - $7.10 = $92.90.",
          "Compare that with a $100 sale in a general category at 6%: referral $6.00, processing $2.10, total $8.10, and you keep $91.90. The 1% difference is worth $1.00 on a $100 order, and $10.00 on every $1,000 of electronics sales. Check your exact category rate in Seller Center before you price, because a wrong category assumption is a pricing error on every order.",
          "A $100 general-category sale with a 15% creator affiliate shows how fast the affiliate adds up: referral $6.00 + processing $2.10 + affiliate $15.00 = $23.10 in total fees. You keep $100.00 - $23.10 = $76.90 before product cost. The creator takes more than twice what TikTok itself takes on that order.",
        ],
      },
      {
        id: "tiktok-vs-shopify",
        title: "5. TikTok Shop vs Shopify on the Same $25 Product",
        content: [
          "Sellers often compare TikTok Shop with their own Shopify store. Take a $25 product with a $12.00 product cost.",
          "TikTok Shop, sold through a creator at 10%: referral fee $25.00 x 6% = $1.50; processing fee ($25.00 x 1.8%) + $0.30 = $0.45 + $0.30 = $0.75; affiliate commission $25.00 x 10% = $2.50; total fees $1.50 + $0.75 + $2.50 = $4.75; profit $25.00 - $4.75 - $12.00 = $8.25.",
          "Shopify, Basic plan with Shopify Payments: processing fee $25.00 x 2.9% + $0.30 = $0.73 + $0.30 = $1.03; profit $25.00 - $1.03 - $12.00 = $11.97.",
          "Shopify keeps $3.72 more on this order. But Shopify brings no traffic, while the TikTok creator brings the buyer. The $2.50 affiliate commission is the price of that traffic. If the creator's video brings a sale you would not have made on your own store, the $8.25 profit is found money. If the buyer would have found your store anyway, the affiliate fee is money you gave away. That is the real decision: not which platform is cheaper, but whether the creator earns their cut.",
        ],
      },
      {
        id: "three-way",
        title: "6. TikTok vs Shopify vs Etsy on a $55 Sale",
        content: [
          "For a direct three-way comparison, take a $55 sale with a $20.00 product cost and no affiliate or advertising involved.",
          "• Shopify (Basic, Shopify Payments): $1.90 in fees. You keep $33.10 after a $20 cost.",
          "• TikTok Shop (no affiliate): $4.59 in fees. You keep $30.41 after a $20 cost.",
          "• Etsy (US): $5.68 in fees. You keep $29.32 after a $20 cost.",
          "Check the TikTok row: referral 6% of $55 = $3.30, processing 1.8% of $55 = $0.99 plus $0.30 = $1.29, total $3.30 + $1.29 = $4.59. You keep $55.00 - $4.59 - $20.00 = $30.41.",
          "Check the Etsy row: listing $0.20 + transaction 6.5% of $55 = $3.58 + processing 3.0% of $55 = $1.65 plus $0.25 = $1.90, total $0.20 + $3.58 + $1.90 = $5.68. You keep $55.00 - $5.68 - $20.00 = $29.32.",
          "TikTok sits in the middle: cheaper than Etsy per order, more expensive than Shopify Payments. But add a 10% affiliate to the TikTok sale and the fees become $4.59 + $5.50 = $10.09, and you keep only $24.91, the lowest of the three. The affiliate rate decides whether TikTok is your cheapest channel or your most expensive one.",
        ],
      },
      {
        id: "affiliate-rate",
        title: "7. How to Set an Affiliate Rate Without Losing Money",
        content: [
          "The affiliate rate is your decision, so set it from your margin, not from what other sellers use.",
          "Start from your target profit, not from 10%. Work backwards. On a $30 product with a $10 cost, the platform fees without an affiliate are $2.64. If you want at least $12.00 profit per order, the most you can offer a creator is $30.00 - $10.00 - $2.64 - $12.00 = $5.36. Offering 20% would leave you $11.36, below your target.",
          "Use different rates for different products. A high-margin product can carry a 20% rate and still profit. A low-margin product may only afford 5%. Set the rate per product in Seller Center, and review it when your costs change.",
          "Test with a low rate first. A 10% rate still attracts creators if your product converts well and your price is reasonable. Raise it only if you are not getting creator applications. Every extra point of commission comes straight out of your profit on every creator-driven order.",
          "Watch the refund rule. When an order is refunded, TikTok returns the referral fee minus a refund administration fee equal to 20% of the referral fee, capped at $5 per item. On a $30 order, the referral fee is $1.80, so the administration fee is $0.36. Small, but it means a refunded order still costs you money.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does TikTok Shop take per sale?",
        answer: "TikTok takes a 6% referral fee plus 1.8% + $0.30 processing on a standard US order: $2.64 on a $30 sale. If a creator drives the sale, add the affiliate commission you set, usually 10% to 20%. At 10%, the total on a $30 sale is $5.64.",
      },
      {
        question: "What is the TikTok Shop referral fee?",
        answer: "It is TikTok's commission on each completed order: 6% for most categories, 5% for electronics and selected fine jewelry and pre-owned items. It is charged on the item price.",
      },
      {
        question: "Do I have to pay a creator affiliate commission?",
        answer: "No. The affiliate commission applies only to sales a creator drives through their link. Sales from your own shop page or your own videos carry no affiliate commission, only the referral and processing fees.",
      },
      {
        question: "Is there a monthly fee for TikTok Shop?",
        answer: "No. There is no setup fee, no monthly fee, and no listing fee. You pay the referral and processing fees only when an order completes.",
      },
      {
        question: "How do I calculate my exact TikTok Shop fees?",
        answer: "Use the TikTok Shop Fee Calculator on this site. Enter your sale price, category, product cost, and affiliate rate, and it applies the current rates.",
      },
    ],
    sources: [
      {
        label: "TikTok Shop Seller Center (US)",
        url: "https://seller-us.tiktok.com/",
      },
      {
        label: "TikTok Shop Academy: Referral & Commission Policy",
        url: "https://seller-us.tiktok.com/university/",
      },
      {
        label: "Shopify Pricing & Processing Rates",
        url: "https://www.shopify.com/pricing",
      },
    ],
  },
};
