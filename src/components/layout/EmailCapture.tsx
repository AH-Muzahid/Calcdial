"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { submitForm } from "@/lib/forms/submit";
import { PixelButton } from "@/components/ui/PixelButton";
import { cn } from "@/lib/utils";

const CobaltSprite = dynamic(
  () => import("@/components/home/CobaltSprite").then((m) => m.CobaltSprite),
  { ssr: false }
);

interface EmailCaptureProps {
  source: "calculator-result" | "guide-footer" | "homepage";
  toolSlug?: string;
  headline?: string;
  description?: string;
  buttonText?: string;
  className?: string;
}

export function EmailCapture({
  source,
  toolSlug,
  headline = "Receive weekly seller profit & fee schedule updates",
  description = "Join 12,000+ online sellers receiving verified fee breakdowns, platform policy alerts, and profit margin strategies.",
  buttonText = "Subscribe",
  className = "",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    const res = await submitForm({
      kind: "newsletter",
      email: trimmed,
      source,
      toolSlug,
      botcheck,
    });

    setIsSubmitting(false);

    if (!res.ok) {
      setErrorMessage(res.error || "Unable to subscribe right now. Please try again.");
      return;
    }

    trackEvent({
      name: "email_signup",
      params: { source, tool_slug: toolSlug },
    });
    setEmail("");
    setSubmitted(true);
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl border border-zinc-200/80 bg-white p-4 sm:p-6 shadow-xs print:hidden font-sans",
        className
      )}
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
        {/* Left Side: Editorial & Subscription Form */}
        <div className="w-full lg:max-w-xl text-left">
          {/* Main Headline */}
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 font-sans leading-snug">
            {headline}
          </h2>

          {/* Subtitle */}
          <p className="mt-2 text-sm text-zinc-600 font-normal leading-normal max-w-lg">
            {description}
          </p>

          {/* Form Area */}
          <div className="mt-4">
            {submitted ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 text-emerald-950 shadow-2xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold text-sm">You are on the fee alert list!</span>
                </div>
                <p className="mt-1 text-xs text-emerald-800 leading-normal">
                  Check your inbox shortly for your 2026 E-commerce Fee Cheat Sheet and schedule updates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2 max-w-md" noValidate>
                <input
                  type="text"
                  name="botcheck"
                  value={botcheck}
                  onChange={(e) => setBotcheck(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  {/* Compact Email Input */}
                  <div
                    className={cn(
                      "relative flex items-center w-full sm:flex-1 h-10 min-h-10 rounded-xl border bg-white px-3.5 shadow-2xs focus-within:ring-1 transition-colors",
                      errorMessage
                        ? "border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-500"
                        : "border-zinc-300 focus-within:border-[#2b5cfd] focus-within:ring-[#2b5cfd]"
                    )}
                  >
                    <Mail className="size-4 text-zinc-500 shrink-0 mr-2 select-none" aria-hidden="true" />
                    <input
                      type="email"
                      aria-label="Email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="Enter your email address"
                      aria-invalid={!!errorMessage}
                      disabled={isSubmitting}
                      required
                      className="h-full w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-500 focus:outline-none font-sans font-medium disabled:opacity-60"
                    />
                  </div>

                  {/* Pixel Matrix Subscribe Button */}
                  <PixelButton
                    type="submit"
                    disabled={isSubmitting}
                    className="h-10 px-5 rounded-xl font-semibold text-sm shrink-0 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? "Subscribing..." : buttonText}</span>
                  </PixelButton>
                </div>

                {errorMessage && (
                  <p role="alert" className="flex items-center gap-1.5 text-xs text-rose-600 font-medium">
                    <AlertCircle className="size-3.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </p>
                )}
              </form>
            )}

            {/* Privacy Subtext */}
            <p className="mt-2 text-xs text-zinc-500 font-normal">
              We respect your seller privacy. Zero spam, unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Right Side: 3D Robot Sprite */}
        <div className="relative flex items-center justify-center shrink-0 w-full lg:w-auto self-center">
          <div className="relative size-32 sm:size-36 lg:size-40 flex items-center justify-center">
            <CobaltSprite
              transparent
              background="transparent"
              follow="page"
              scale={135}
              reach={7}
              lean={5}
              float={3}
              blink={10}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
