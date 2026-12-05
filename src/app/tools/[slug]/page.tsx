import { notFound } from "next/navigation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { TOOLS, getToolBySlug } from "@/data/tools-registry";
import { getPresetSeoData } from "@/lib/seo/preset-metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FormulaBreakdown } from "@/components/seo/FormulaBreakdown";
import { WorkedExample } from "@/components/seo/WorkedExample";
import { FAQAccordion } from "@/components/seo/FAQAccordion";
import { RelatedTools, RelatedPresets, RelatedGuides } from "@/components/seo/RelatedTools";
import { AdSlot } from "@/components/layout/AdSlot";
import { AffiliateCallout } from "@/components/layout/AffiliateCallout";
import { EmailCapture } from "@/components/layout/EmailCapture";
import { ActionButtons } from "@/components/layout/ActionButtons";
import { DesktopToolSidebar } from "@/components/layout/DesktopToolSidebar";
import { FeeScheduleTable } from "@/components/seo/FeeScheduleTable";
import { InDepthGuide } from "@/components/seo/InDepthGuide";
import { PresetDeepDive } from "@/components/seo/PresetDeepDive";

// Code-split Calculators per route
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
  return TOOLS.flatMap((tool) => [
    { slug: tool.slug },
    ...tool.pSEOPresets.map((preset) => ({
      slug: `${tool.slug}-${preset}`,
    })),
  ]);
}

const TOOL_OG_IMAGES: Record<string, string> = {
  "etsy-fee-calculator": "/og/etsy-guide-og.png",
  "shopify-profit-calculator": "/og/shopify-guide-og.png",
  "tiktok-shop-fee-calculator": "/og/tiktok-guide-og.png",
  "pod-profit-calculator": "/og/pod-guide-og.png",
  "stripe-vs-paypal-fee-calculator": "/og/payments-guide-og.png",
  "etsy-vs-shopify-vs-tiktok-shop-calculator": "/og/comparison-guide-og.png",
  "ebay-fee-calculator": "/og/calcdial-og.png",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Calculator Not Found" };

  const matchedPreset = tool.pSEOPresets.find((p) => slug === `${tool.slug}-${p}`);
  const presetData = getPresetSeoData(tool.slug, matchedPreset);

  const pageTitle = presetData?.title || tool.title;
  const pageDescription = presetData?.description || tool.shortDescription;
  const canonicalUrl = `https://calcdial.com/tools/${slug}/`;
  const ogImage = TOOL_OG_IMAGES[tool.slug] || "/og/calcdial-og.png";

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      title: presetData ? pageTitle : `${pageTitle} — Free Instant Calculator`,
      description: pageDescription,
      url: canonicalUrl,
      siteName: "CalcDial",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const matchedPreset = tool.pSEOPresets.find((p) => slug === `${tool.slug}-${p}`);
  const presetData = getPresetSeoData(tool.slug, matchedPreset);
  const canonicalUrl = `https://calcdial.com/tools/${slug}/`;

  const effectiveFaqs = presetData
    ? [presetData.presetFaq, ...presetData.extraFaqs, ...tool.faqs.slice(0, 2)]
    : tool.faqs;
  const effectiveExamples = presetData ? [presetData.sampleWorkedExample] : tool.workedExamples;

  // 1. SoftwareApplication JSON-LD Schema (strictly factual, no synthetic ratings)
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: presetData?.h1 || tool.title,
    url: canonicalUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: presetData?.description || tool.shortDescription,
  };

  // 2. FAQPage JSON-LD Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: effectiveFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  // 3. BreadcrumbList JSON-LD Schema
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://calcdial.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: tool.isComparison ? "Comparisons" : "Calculators",
      item: tool.isComparison ? "https://calcdial.com/comparisons/" : "https://calcdial.com/calculators/",
    },
    ...(presetData
      ? [
          {
            "@type": "ListItem",
            position: 3,
            name: tool.title,
            item: `https://calcdial.com/tools/${tool.slug}/`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: presetData.presetLabel,
            item: canonicalUrl,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 3,
            name: tool.title,
            item: canonicalUrl,
          },
        ]),
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-8 py-3 sm:py-5">
      {/* Schemas */}
      <JsonLd data={softwareAppSchema} />
      {effectiveFaqs.length > 0 && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      <Breadcrumbs
        items={[
          {
            label: tool.isComparison ? "Comparisons" : "Calculators",
            href: tool.isComparison ? "/comparisons" : "/calculators",
          },
          ...(presetData
            ? [
                {
                  label: tool.isComparison ? tool.title.replace(" Fee Comparison", "") : tool.title,
                  href: `/tools/${tool.slug}`,
                },
                { label: presetData.presetLabel },
              ]
            : [{ label: tool.isComparison ? tool.title.replace(" Fee Comparison", "") : tool.title }]),
        ]}
      />

      <div className="flex flex-col lg:flex-row lg:items-start lg:gap-6 xl:gap-8 mt-2">
        {/* Main Content Column */}
        <div className="min-w-0 flex-1">
          {/* SECTION 1: H1 Title + Quick Actions */}
          <header className="mb-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-zinc-950">
                  {presetData ? presetData.h1 : tool.title}
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-700 font-medium leading-normal max-w-2xl">
                  {presetData ? presetData.introSummary : tool.shortDescription}
                </p>
              </div>

              {/* Quick Actions (Desktop & Mobile) */}
              <div className="shrink-0 self-start md:self-auto">
                <ActionButtons toolSlug={tool.slug} title={presetData ? presetData.h1 : tool.title} />
              </div>
            </div>

            {presetData && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 rounded-xl border border-zinc-200/80 bg-white p-3 sm:p-4 shadow-2xs">
                {presetData.ratesSummary.map((fact) => (
                  <div key={fact.label} className="min-w-0">
                    <span className="block text-xs font-medium text-zinc-500 truncate">
                      {fact.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs sm:text-sm font-bold text-zinc-950 tabular-nums truncate">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </header>

          {/* SECTION 2: Interactive Calculator Card (Above the Fold) */}
          <section className="my-3">
            {tool.slug === "etsy-fee-calculator" && (
              <EtsyFeeCalculator initialCountry={matchedPreset || "us"} />
            )}
            {tool.slug === "pod-profit-calculator" && (
              <PodProfitCalculator initialProduct={matchedPreset || "t-shirts"} />
            )}
            {tool.slug === "tiktok-shop-fee-calculator" && (
              <TikTokFeeCalculator initialCategory={matchedPreset || "beauty"} />
            )}
            {tool.slug === "shopify-profit-calculator" && (
              <ShopifyProfitCalculator initialGateway={matchedPreset || "shopify-payments"} />
            )}
            {tool.slug === "etsy-vs-shopify-vs-tiktok-shop-calculator" && (
              <MarketplaceComparison initialCurrency={presetData?.mappedCurrency || "usd"} />
            )}
            {tool.slug === "stripe-vs-paypal-fee-calculator" && (
              <PaymentComparison initialCurrency={presetData?.mappedCurrency || "usd"} />
            )}
            {tool.slug === "ebay-fee-calculator" && (
              <EbayFeeCalculator initialCategory={matchedPreset || "general"} />
            )}
          </section>

          {/* SECTION 3: 2-Column Responsive Section: Formula & Methodology (Left) | Worked Example (Right) */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 my-5 sm:my-8">
            <FormulaBreakdown
              formulaMarkdown={tool.formulaMarkdown}
              toolTitle={presetData?.h1 || tool.title}
              toolSlug={tool.slug}
              config={tool.formulaConfig}
            />
            <WorkedExample
              examples={effectiveExamples}
              config={tool.workedExampleConfig}
            />
          </section>

          {/* SECTION 4: Related Calculators & Regional/Category Presets */}
          <RelatedTools relatedToolSlugs={tool.relatedTools} />
          <RelatedPresets
            toolSlug={tool.slug}
            presets={tool.pSEOPresets}
            currentPreset={matchedPreset}
          />

          {/* SECTION 5: Unique Preset Analysis OR Full Parent Handbook (Eliminates Duplicate Footprint) */}
          {presetData ? (
            <PresetDeepDive
              presetData={presetData}
              toolSlug={tool.slug}
              toolTitle={tool.title}
            />
          ) : (
            <InDepthGuide toolSlug={tool.slug} />
          )}

          {/* Contextual Affiliate Recommendation Slot (Naturally placed following in-depth guide) */}
          {tool.affiliatePartner && tool.affiliateUrl && (
            <AffiliateCallout
              partner={tool.affiliatePartner}
              toolSlug={tool.slug}
              headline={tool.affiliateCta || `Recommended Partner: ${tool.affiliatePartner}`}
              description={
                tool.affiliatePartner.toLowerCase() === "shopify"
                  ? "Sell online, manage orders, and scale your brand with Shopify's 3-day free trial and $1/month promo."
                  : tool.affiliatePartner.toLowerCase() === "printify"
                  ? "Access 900+ high-quality print-on-demand products with global automated fulfillment."
                  : tool.affiliatePartner.toLowerCase() === "wise"
                  ? "Receive and convert international payments with transparent mid-market exchange rates."
                  : `Explore official tools and integrations from ${tool.affiliatePartner}.`
              }
              ctaText={
                tool.affiliatePartner.toLowerCase() === "shopify"
                  ? "Try Shopify"
                  : tool.affiliatePartner.toLowerCase() === "printify"
                  ? "Explore Printify"
                  : tool.affiliatePartner.toLowerCase() === "wise"
                  ? "Get Wise Business"
                  : `Visit ${tool.affiliatePartner}`
              }
              url={tool.affiliateUrl}
            />
          )}

          {/* SECTION 6: Comprehensive Platform Fee Reference Tables (Parent Pages Only) */}
          {!presetData && <FeeScheduleTable toolSlug={tool.slug} />}

          {/* SECTION 7: High-Yield In-Content Ad Slot (Pre-FAQ Engagement) */}
          <AdSlot position="in-content" />

          {/* SECTION 8: FAQ Accordion + JSON-LD Schema */}
          <FAQAccordion faqs={effectiveFaqs} />

          {/* SECTION 10: Related Seller Guides (Clean minimal pills at the bottom) */}
          {tool.relatedGuides && tool.relatedGuides.length > 0 && (
            <RelatedGuides guideSlugs={tool.relatedGuides} />
          )}
        </div>

        {/* Right Desktop Sticky Sidebar (Visible on lg and above) */}
        <DesktopToolSidebar currentSlug={slug} />
      </div>

      {/* SECTION 10: Weekly Fee Alerts Newsletter — Direct Above Footer */}
      <section className="mt-8 sm:mt-12">
        <EmailCapture source="calculator-result" toolSlug={tool.slug} />
      </section>
    </div>
  );
}
