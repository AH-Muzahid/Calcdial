"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CookieConsent } from "./CookieConsent";
import { cn } from "@/lib/utils";

const CommandMenu = dynamic(
  () => import("./CommandMenu").then((m) => m.CommandMenu),
  { ssr: false }
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isEmbed = pathname?.startsWith("/embed/");
  const isHome = pathname === "/";
  const [commandSeed, setCommandSeed] = useState<{ open: boolean; query: string } | null>(null);

  useEffect(() => {
    if (commandSeed) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandSeed({ open: true, query: "" });
      }
    };

    const onOpenEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ query?: string }>;
      setCommandSeed({ open: true, query: customEvent.detail?.query || "" });
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onOpenEvent);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onOpenEvent);
    };
  }, [commandSeed]);

  if (isEmbed) {
    return (
      <main className="w-full min-h-screen bg-white">
        {children}
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f4f5] text-zinc-950 flex flex-col font-sans">
      <Header />
      <main className={cn("flex-1 w-full", !isHome && "pt-16")}>
        {children}
      </main>
      <Footer />
      {/* ⌘K Command Palette (lazy-loaded on first open) */}
      {commandSeed && (
        <CommandMenu initialOpen={commandSeed.open} initialQuery={commandSeed.query} />
      )}
      {/* Cookie Consent Banner */}
      <CookieConsent />
    </div>
  );
}
