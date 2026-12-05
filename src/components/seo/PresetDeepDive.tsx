import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PresetSeoData } from "@/lib/seo/preset-metadata";

interface PresetDeepDiveProps {
  presetData: PresetSeoData;
  toolSlug: string;
  toolTitle: string;
}

export function PresetDeepDive({
  presetData,
  toolSlug,
  toolTitle,
}: PresetDeepDiveProps) {
  return (
    <article className="my-8 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-7 shadow-2xs font-sans text-zinc-800 space-y-5">
      <div className="border-b border-zinc-100 pb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2b5cfd] block mb-1">
          Localized 2026 Fee Analysis
        </span>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950">
          {presetData.uniqueSectionTitle}
        </h2>
      </div>

      <div className="space-y-3 text-sm text-zinc-600 leading-relaxed">
        {presetData.uniqueParagraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="pt-2">
        <h3 className="text-sm font-bold text-zinc-950 mb-2.5">
          Multi-Ticket Payout &amp; Fee Matrix ({presetData.presetLabel})
        </h3>
        <div className="overflow-x-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/80 text-zinc-700 font-semibold">
                <th className="py-2.5 px-3 rounded-l-lg">{presetData.priceTierColumns[0]}</th>
                <th className="py-2.5 px-3">{presetData.priceTierColumns[1]}</th>
                <th className="py-2.5 px-3">{presetData.priceTierColumns[2]}</th>
                <th className="py-2.5 px-3">{presetData.priceTierColumns[3]}</th>
                <th className="py-2.5 px-3 text-right rounded-r-lg">{presetData.priceTierColumns[4]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-zinc-800">
              {presetData.priceTierRows.map((row) => (
                <tr key={row.ticket} className="hover:bg-zinc-50/60">
                  <td className="py-2.5 px-3 font-semibold text-zinc-950 font-mono tabular-nums">{row.ticket}</td>
                  <td className="py-2.5 px-3 font-mono text-rose-600 tabular-nums">{row.fees}</td>
                  <td className="py-2.5 px-3 font-mono font-semibold text-emerald-700 tabular-nums">{row.payout}</td>
                  <td className="py-2.5 px-3 font-mono text-zinc-700 tabular-nums">{row.effectiveRate}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-zinc-600 tabular-nums">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-zinc-500">
          Need global fee schedules across all tiers?
        </span>
        <Link
          href={`/tools/${toolSlug}/`}
          prefetch={false}
          className="inline-flex items-center gap-1 font-semibold text-[#2b5cfd] hover:underline"
        >
          <span>View Full {toolTitle} Reference</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
