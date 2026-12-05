"use client";

import React from "react";
import { Search } from "lucide-react";

export function HeroSearchButton() {
  return (
    <div className="animate-hero-cta relative mt-8 max-w-lg mx-auto w-full px-2 sm:px-0">
      <div className="animate-hero-bloom pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-[#2b5cfd]/25 blur-xl transform-gpu" />
      <button
        type="button"
        onClick={() => {
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent("open-command-menu"));
          }
        }}
        className="flex items-center w-full rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.18)] p-2 pl-4 gap-2 transition-shadow hover:shadow-[0_16px_36px_rgba(0,0,0,0.22)] focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-[#2b5cfd]/30 cursor-pointer text-left group"
        aria-label="Open search command palette"
      >
        <span className="flex-1 min-w-0 py-2 text-sm text-zinc-500 font-normal font-sans select-none">
          <span className="sm:hidden">Search seller calculators...</span>
          <span className="hidden sm:inline">Search seller calculators (Etsy, Shopify, TikTok)...</span>
        </span>
        <div className="hidden sm:inline-flex items-center gap-1 mr-1 px-2 py-1 rounded-lg bg-zinc-100 border border-zinc-200/80 text-xs font-mono font-semibold text-zinc-500">
          <span>⌘</span>
          <span>K</span>
        </div>
        <span
          className="flex size-9 items-center justify-center rounded-xl bg-[#2b5cfd] text-white shadow-xs group-hover:bg-[#2554f6] shrink-0 transition-colors"
          aria-hidden="true"
        >
          <Search className="size-4 stroke-[2.5]" />
        </span>
      </button>
    </div>
  );
}
