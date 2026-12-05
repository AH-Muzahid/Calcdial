import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { TOOLS, getToolBySlug } from "@/data/tools-registry";

// Code-split Calculators per embed route
const EtsyFeeCalculator = dynamic(() =>
  import("@/components/calculators/EtsyFeeCalculator").then((m) => m.EtsyFeeCalculator)
);
const PodProfitCalculator = dynamic(() =>
  import("@/components/calculators/PodProfitCalculator").then((m) => m.PodProfitCalculator)
);
const TikTokFeeCalculator = dynamic(() =>
  import("@/components/calculators/TikTokFeeCalculator").then((m) => m.TikTokFeeCalculator)
);
const ShopifyProfitCalculator = dynamic(() =>
  import("@/components/calculators/ShopifyProfitCalculator").then((m) => m.ShopifyProfitCalculator)
);
const MarketplaceComparison = dynamic(() =>
  import("@/components/calculators/MarketplaceComparison").then((m) => m.MarketplaceComparison)
);
const PaymentComparison = dynamic(() =>
  import("@/components/calculators/PaymentComparison").then((m) => m.PaymentComparison)
);
const EbayFeeCalculator = dynamic(() =>
  import("@/components/calculators/EbayFeeCalculator").then((m) => m.EbayFeeCalculator)
);

export async function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Widget Not Found" };

  return {
    title: `${tool.title} (Embed Widget)`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function EmbedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  return (
    <div className="p-3 bg-white min-h-screen flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-200/80 gap-2">
          <h2 className="text-sm font-bold text-zinc-950 truncate">{tool.title}</h2>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-md border border-zinc-200/60 whitespace-nowrap shrink-0">
            Free Widget
          </span>
        </div>

        {tool.slug === "etsy-fee-calculator" && <EtsyFeeCalculator isEmbed={true} />}
        {tool.slug === "pod-profit-calculator" && <PodProfitCalculator isEmbed={true} />}
        {tool.slug === "tiktok-shop-fee-calculator" && <TikTokFeeCalculator isEmbed={true} />}
        {tool.slug === "shopify-profit-calculator" && <ShopifyProfitCalculator isEmbed={true} />}
        {tool.slug === "etsy-vs-shopify-vs-tiktok-shop-calculator" && (
          <MarketplaceComparison isEmbed={true} />
        )}
        {tool.slug === "stripe-vs-paypal-fee-calculator" && (
          <PaymentComparison isEmbed={true} />
        )}
        {tool.slug === "ebay-fee-calculator" && <EbayFeeCalculator isEmbed={true} />}
      </div>

      <footer className="mt-4 pt-2 border-t border-zinc-200/80 flex items-center justify-between text-[11px] text-zinc-500">
        <span>Updated for 2026</span>
        <Link
          href={`https://calcdial.com/tools/${tool.slug}`}
          target="_blank"
          rel="noopener"
          className="font-medium text-zinc-900 hover:text-blue-600 hover:underline transition-colors"
        >
          Powered by CalcDial &rarr;
        </Link>
      </footer>
    </div>
  );
}
