export function EbayInDepthGuide() {
  return (
    <article className="my-8 rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-2xs font-sans text-zinc-800 space-y-6">
      <div className="border-b border-zinc-100 pb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2b5cfd] block mb-1">
          Complete 2026 Seller Handbook
        </span>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950">
          How eBay Seller Fees Work in 2026: Final Value Fees, Store Tiers &amp; Promoted Ads
        </h2>
        <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
          Learn exactly how US ebay.com calculates Final Value Fees on item price, buyer-paid shipping, and sales tax—so you never underprice a listing or lose margin to Promoted Listings.
        </p>
      </div>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-zinc-950">
          1. The Two Parts of Every eBay Final Value Fee
        </h3>
        <p className="text-sm text-zinc-600 leading-relaxed">
          Under eBay&apos;s Managed Payments fee structure, there is no separate payment processing charge—both marketplace commission and card processing are rolled into one Final Value Fee:
        </p>
        <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-1.5 leading-relaxed">
          <li>
            <strong>Category Variable Percentage:</strong> Most standard US categories without a Store pay <strong>13.6%</strong> on the first $7,500 per item (dropping to 2.35% above $7,500). Specialized tiers range from <strong>6.7%</strong> (Guitars &amp; Basses) and <strong>8.0%</strong> ($150+ Athletic Sneakers) up to <strong>15.3%</strong> (Books, Movies &amp; Music).
          </li>
          <li>
            <strong>Fixed Per-Order Fee:</strong> eBay charges <strong>$0.30</strong> for orders totaling $10.00 or less, and <strong>$0.40</strong> per order for totals above $10.00 (waived on qualifying $150+ sneakers).
          </li>
        </ul>
      </section>

      <section className="space-y-3 pt-2 border-t border-zinc-100">
        <h3 className="text-base sm:text-lg font-bold text-zinc-950">
          2. Why Sales Tax &amp; Buyer Shipping Inflate Your Effective Fee Rate
        </h3>
        <p className="text-sm text-zinc-600 leading-relaxed">
          Unlike older fee models, eBay assesses the Final Value Fee percentage—and any Promoted Listings Standard ad rate—on the <strong>total amount of the sale</strong>, which includes the item price, buyer-paid shipping, handling fees, and state sales tax collected by eBay at checkout. On an item sold for $50 + $10 shipping + $4.80 sales tax ($64.80 fee base), a 13.6% rate charges <strong>$8.81</strong> instead of $6.80—making the effective deduction on your $60 seller revenue <strong>15.35%</strong> once the $0.40 fixed fee is added.
        </p>
      </section>

      <section className="space-y-3 pt-2 border-t border-zinc-100">
        <h3 className="text-base sm:text-lg font-bold text-zinc-950">
          3. Starter vs. Basic eBay Store Break-Even Math
        </h3>
        <p className="text-sm text-zinc-600 leading-relaxed">
          A <strong>Starter Store</strong> does not lower your Final Value Fee rates. Upgrading to a <strong>Basic Store</strong> (~$21.95/month billed annually) drops general categories from 13.6% to <strong>12.7%</strong> (a 0.90% savings) and slashes Consumer Electronics &amp; Computers from 13.6% down to <strong>9.35%</strong> (a 4.25% savings). If you sell electronics, the Basic Store subscription pays for itself at just <strong>~$517/month</strong> in gross sales ($21.95 ÷ 0.0425).
        </p>
      </section>
    </article>
  );
}
