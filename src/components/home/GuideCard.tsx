import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GuideCardProps {
  slug: string;
  title: string;
  description?: string;
  readTime: string;
  type: "etsy" | "shopify" | "tiktok" | "comparison" | "margin" | "tax";
  className?: string;
}

const SLUG_IMAGES: Record<string, string> = {
  "how-much-does-etsy-take-from-a-25-dollar-sale": "/guides/etsy-25-sale.webp",
  "how-much-does-shopify-take-per-sale": "/guides/shopify-per-sale.webp",
  "tiktok-shop-fees-2026": "/guides/tiktok-shop-fees.webp",
  "etsy-vs-shopify-vs-tiktok-shop-comparison": "/guides/channel-comparison.webp",
  "how-to-calculate-etsy-fees-2026": "/guides/etsy-25-sale.webp",
  "etsy-regulatory-operating-fee-by-country-2026": "/guides/etsy-25-sale.webp",
  "etsy-10000-offsite-ads-threshold-guide": "/guides/etsy-25-sale.webp",
  "pod-pricing-strategy-offsite-ads": "/guides/pod-margins.webp",
  "printify-vs-printful-profit-margin-2026": "/guides/pod-margins.webp",
  "pass-payment-processing-fees-to-clients": "/guides/invoice-payments.webp",
  "tiktok-shop-refund-fee-and-return-losses-2026": "/guides/tiktok-shop-fees.webp",
  "shopify-paypal-2-percent-transaction-fee-trap": "/guides/shopify-per-sale.webp",
};

const TYPE_FALLBACK_IMAGES: Record<GuideCardProps["type"], string> = {
  etsy: "/guides/etsy-25-sale.webp",
  shopify: "/guides/shopify-per-sale.webp",
  tiktok: "/guides/tiktok-shop-fees.webp",
  comparison: "/guides/channel-comparison.webp",
  margin: "/guides/pod-margins.webp",
  tax: "/guides/invoice-payments.webp",
};

export function GuideCard({
  slug,
  title,
  description,
  readTime,
  type,
  className = "",
}: GuideCardProps) {
  const imageSrc = SLUG_IMAGES[slug] ?? TYPE_FALLBACK_IMAGES[type];

  return (
    <Link
      href={`/guides/${slug}`}
      prefetch={false}
      className={cn(
        "group relative isolate flex flex-col rounded-xl border border-zinc-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] select-none transform-gpu",
        "transition-[transform,border-color,box-shadow] duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]",
        "active:translate-y-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40",
        className
      )}
    >
      {/* Generated Editorial Artwork Thumbnail */}
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-zinc-100 border-b border-zinc-200/70">
        <Image
          src={imageSrc}
          alt={title}
          width={720}
          height={480}
          className="size-full object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Guide Card Body */}
      <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between bg-white">
        <div>
          <h3 className="font-semibold text-base text-zinc-950 group-hover:text-[#2b5cfd] transition-colors duration-200 leading-snug line-clamp-2">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-xs text-zinc-600 leading-relaxed line-clamp-2 font-normal">
              {description}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-normal">
          <div className="flex items-center gap-2 text-zinc-500">
            <Clock className="size-4 text-zinc-400" aria-hidden="true" />
            <span className="font-mono tabular-nums">{readTime}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2b5cfd] transition-transform duration-150 group-hover:translate-x-0.5">
            <span>Read guide</span>
            <ArrowRight className="size-4 stroke-[2.2]" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
