import Link from "next/link";
import { getToolBySlug, getGuideBySlug } from "@/data/tools-registry";
import { getPresetSeoData } from "@/lib/seo/preset-metadata";
import { cn } from "@/lib/utils";
import { ArrowRight, BookOpen } from "lucide-react";

interface RelatedToolsProps {
  relatedToolSlugs: string[];
  relatedGuideSlugs?: string[];
}

export function RelatedTools({ relatedToolSlugs }: RelatedToolsProps) {
  const tools = relatedToolSlugs.map((slug) => getToolBySlug(slug)).filter(Boolean);

  if (tools.length === 0) return null;

  return (
    <section className="my-5 pt-4 border-t border-zinc-200/70 print:hidden font-sans">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold text-zinc-600">
          Related Calculators
        </h2>
        <span className="text-xs text-zinc-500 font-normal">
          Cross-check fees
        </span>
      </div>

      {/* Ultra-compact, Icon-Free Minimal Pills */}
      <div className="flex flex-wrap gap-2">
        {tools.map((t) => (
          <Link
            key={t!.slug}
            href={`/tools/${t!.slug}`}
            prefetch={false}
            className="group inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-200/85 bg-zinc-50/70 hover:bg-white hover:border-[#2b5cfd] px-3 py-2 text-xs font-semibold text-zinc-700 hover:text-[#2b5cfd] shadow-2xs hover:shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40"
          >
            <span>{t!.title}</span>
            <ArrowRight className="size-3.5 text-zinc-400 group-hover:text-[#2b5cfd] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function RelatedPresets({
  toolSlug,
  presets,
  currentPreset,
}: {
  toolSlug: string;
  presets: string[];
  currentPreset?: string;
}) {
  if (!presets || presets.length === 0) return null;

  return (
    <section className="my-6 pt-5 border-t border-zinc-200/70 print:hidden font-sans">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-600">
          Regional &amp; Category Presets
        </h2>
        {currentPreset && (
          <Link
            href={`/tools/${toolSlug}`}
            prefetch={false}
            className="inline-flex min-h-8 items-center text-xs font-semibold text-[#2b5cfd] hover:underline"
          >
            All defaults
          </Link>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const data = getPresetSeoData(toolSlug, preset);
          const isActive = currentPreset === preset;
          return (
            <Link
              key={preset}
              href={`/tools/${toolSlug}-${preset}`}
              prefetch={false}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2b5cfd]/40",
                isActive
                  ? "border-[#2b5cfd] bg-[#2b5cfd]/10 font-semibold text-[#2b5cfd]"
                  : "border-zinc-200/85 bg-white text-zinc-700 hover:border-[#2b5cfd] hover:text-[#2b5cfd]"
              )}
            >
              <span>{data?.presetLabel || preset.toUpperCase()}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function RelatedGuides({ guideSlugs }: { guideSlugs: string[] }) {
  const guides = guideSlugs.map((slug) => getGuideBySlug(slug)).filter(Boolean);
  if (guides.length === 0) return null;

  return (
    <section className="my-6 pt-5 border-t border-zinc-200/70 print:hidden font-sans">
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-600">
          Related Seller Guides
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {guides.map((g) => (
          <Link
            key={g!.slug}
            href={`/guides/${g!.slug}`}
            prefetch={false}
            className="group inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-200/85 bg-white hover:border-zinc-900 px-3 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-950 shadow-2xs transition-all"
          >
            <BookOpen className="size-3.5 text-zinc-400 group-hover:text-zinc-950" />
            <span>{g!.title}</span>
            <ArrowRight className="size-3.5 text-zinc-400 group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>
    </section>
  );
}
