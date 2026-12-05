import { notFound } from "next/navigation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PixelLink } from "@/components/ui/PixelButton";
import { DETAILED_GUIDES } from "@/content/guides/guide-data";
import { GUIDES } from "@/data/tools-registry";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQAccordion } from "@/components/seo/FAQAccordion";
import { AdSlot } from "@/components/layout/AdSlot";
import { EmailCapture } from "@/components/layout/EmailCapture";

const EtsyFeeCalculator = dynamic(() =>
  import("@/components/calculators/EtsyFeeCalculator").then((m) => m.EtsyFeeCalculator)
);
const MarketplaceComparison = dynamic(() =>
  import("@/components/calculators/MarketplaceComparison").then((m) => m.MarketplaceComparison)
);
const PodProfitCalculator = dynamic(() =>
  import("@/components/calculators/PodProfitCalculator").then((m) => m.PodProfitCalculator)
);
const PaymentComparison = dynamic(() =>
  import("@/components/calculators/PaymentComparison").then((m) => m.PaymentComparison)
);
const ShopifyProfitCalculator = dynamic(() =>
  import("@/components/calculators/ShopifyProfitCalculator").then((m) => m.ShopifyProfitCalculator)
);
const TikTokFeeCalculator = dynamic(() =>
  import("@/components/calculators/TikTokFeeCalculator").then((m) => m.TikTokFeeCalculator)
);
const EbayFeeCalculator = dynamic(() =>
  import("@/components/calculators/EbayFeeCalculator").then((m) => m.EbayFeeCalculator)
);

export async function generateStaticParams() {
  return GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

const GUIDE_OG_IMAGES: Record<string, string> = {
  "how-to-calculate-etsy-fees-2026": "/og/etsy-guide-og.png",
  "how-much-does-etsy-take-from-a-25-dollar-sale": "/og/etsy-guide-og.png",
  "etsy-regulatory-operating-fee-by-country-2026": "/og/etsy-guide-og.png",
  "etsy-10000-offsite-ads-threshold-guide": "/og/etsy-guide-og.png",
  "how-much-does-shopify-take-per-sale": "/og/shopify-guide-og.png",
  "shopify-paypal-2-percent-transaction-fee-trap": "/og/shopify-guide-og.png",
  "tiktok-shop-fees-2026": "/og/tiktok-guide-og.png",
  "tiktok-shop-refund-fee-and-return-losses-2026": "/og/tiktok-guide-og.png",
  "etsy-vs-shopify-vs-tiktok-shop-comparison": "/og/comparison-guide-og.png",
  "pod-pricing-strategy-offsite-ads": "/og/pod-guide-og.png",
  "printify-vs-printful-profit-margin-2026": "/og/pod-guide-og.png",
  "pass-payment-processing-fees-to-clients": "/og/payments-guide-og.png",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = DETAILED_GUIDES[slug];
  if (!guide) return { title: "Guide Not Found" };

  const canonicalUrl = `https://calcdial.com/guides/${slug}/`;
  const ogImage = GUIDE_OG_IMAGES[slug] || "/og/calcdial-og.png";

  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.metaDescription,
      url: canonicalUrl,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: [guide.author],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.metaDescription,
      images: [ogImage],
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = DETAILED_GUIDES[slug];
  if (!guide) notFound();

  const canonicalUrl = `https://calcdial.com/guides/${slug}/`;
  const ogImage = GUIDE_OG_IMAGES[slug] || "/og/calcdial-og.png";

  // Article JSON-LD Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    image: `https://calcdial.com${ogImage}`,
    author: {
      "@type": "Organization",
      name: guide.author,
    },
    publisher: {
      "@type": "Organization",
      name: "CalcDial",
      logo: {
        "@type": "ImageObject",
        url: "https://calcdial.com/icon-512.png",
      },
    },
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  // FAQPage JSON-LD Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  // BreadcrumbList JSON-LD Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://calcdial.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: "https://calcdial.com/guides/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={articleSchema} />
      {guide.faqs.length > 0 && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      <Breadcrumbs
        items={[
          { label: "Guides", href: "/guides" },
          { label: guide.title },
        ]}
      />

      <header className="border-b border-zinc-200/90 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-100/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-600">
          <span>Seller Masterclass</span>
          <span className="text-zinc-400">•</span>
          <span>{guide.readTime}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl leading-tight">
          {guide.title}
        </h1>
        <p className="mt-3 text-base text-zinc-600 leading-relaxed">
          {guide.subtitle}
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs text-zinc-500">
          <span>By {guide.author}</span>
          <span>•</span>
          <span>Updated {new Date(guide.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
      </header>

      {/* Table of Contents */}
      <nav aria-label="Table of contents" className="my-6 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5 print:hidden">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
          In This Guide
        </h2>
        <ul className="mt-2 space-y-0.5 text-xs sm:text-sm text-zinc-700 font-medium">
          {guide.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex min-h-8 items-center py-1 hover:text-zinc-950 hover:underline transition-colors">
                {s.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#interactive-tool" className="inline-flex min-h-8 items-center gap-1 py-1 font-semibold text-blue-600 hover:text-blue-700 hover:underline">
              <span>Interactive Calculator</span>
              <span>&rarr;</span>
            </a>
          </li>
          <li>
            <a href="#frequently-asked-questions" className="inline-flex min-h-8 items-center py-1 hover:text-zinc-950 hover:underline transition-colors">
              Frequently Asked Questions
            </a>
          </li>
        </ul>
      </nav>

      <AdSlot position="in-content" />

      {/* Guide Editorial Sections */}
      <div className="space-y-8 text-base text-zinc-700 leading-relaxed">
        {guide.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="scroll-mt-20">
            <h2 className="text-xl font-bold text-zinc-950 mb-3">{sec.title}</h2>
            {sec.content.map((p, pIdx) => (
              <p key={pIdx} className="mb-3">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Embedded Mini-Calculator */}
      <section id="interactive-tool" className="my-10 scroll-mt-20">
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-zinc-700">
            Live Calculator Tool
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-zinc-950">
            Try It with Your Product Numbers
          </h3>
        </div>
        {guide.primaryToolSlug === "etsy-fee-calculator" && <EtsyFeeCalculator isEmbed={true} />}
        {guide.primaryToolSlug === "shopify-profit-calculator" && (
          <ShopifyProfitCalculator isEmbed={true} />
        )}
        {guide.primaryToolSlug === "tiktok-shop-fee-calculator" && (
          <TikTokFeeCalculator isEmbed={true} />
        )}
        {guide.primaryToolSlug === "etsy-vs-shopify-vs-tiktok-shop-calculator" && (
          <MarketplaceComparison isEmbed={true} />
        )}
        {guide.primaryToolSlug === "pod-profit-calculator" && <PodProfitCalculator isEmbed={true} />}
        {guide.primaryToolSlug === "stripe-vs-paypal-fee-calculator" && (
          <PaymentComparison isEmbed={true} />
        )}
        {guide.primaryToolSlug === "ebay-fee-calculator" && (
          <EbayFeeCalculator isEmbed={true} />
        )}
      </section>

      {/* Mid-Guide Ad Placement */}
      <AdSlot position="in-content" />

      {/* Frequently Asked Questions */}
      <div id="frequently-asked-questions" className="scroll-mt-20">
        <FAQAccordion faqs={guide.faqs} />
      </div>

      {/* Official Sources & References */}
      {guide.sources && guide.sources.length > 0 && (
        <section id="official-sources" className="my-8 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs">
          <h2 className="text-base font-bold text-zinc-950">
            Official Sources &amp; Fee Schedules
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Rates verified directly against official platform documentation:
          </p>
          <ul className="mt-2.5 space-y-0.5 text-xs sm:text-sm">
            {guide.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center py-1 text-[#2b5cfd] hover:underline font-medium"
                >
                  {src.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Contextual Link to Full Calculator */}
      <div className="my-8 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 sm:p-7 text-center print:hidden">
        <h3 className="text-base font-bold text-zinc-950">Need more advanced options or country presets?</h3>
        <p className="mt-1 text-xs sm:text-sm text-zinc-600">
          Open the full standalone calculator for additional currencies and worked examples.
        </p>
        <PixelLink
          href={`/tools/${guide.primaryToolSlug}`}
          prefetch={false}
          className="mt-4 px-5 py-2.5 text-xs sm:text-sm"
        >
          Open Full Calculator &rarr;
        </PixelLink>
      </div>

      <EmailCapture source="guide-footer" toolSlug={guide.primaryToolSlug} />
    </article>
  );
}
