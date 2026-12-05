"use client";

import { useState } from "react";
import { FAQItem } from "@/data/tools-registry";
import { HelpCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  // First item open by default for immediate value & zero CLS
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="my-10 pt-8 sm:pt-10 border-t border-zinc-200 print:hidden font-sans">
      {/* Header - Clean, No outer card wrapper */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1.5">
          <HelpCircle className="size-5 text-zinc-900" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950">
            Frequently Asked Questions
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 font-medium">
          Verified answers regarding transaction fee calculations, gateway deductions, and net profit margins.
        </p>
      </div>

      {/* Clean Divider-Based Accordion List */}
      <div className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-btn-${idx}`;

          return (
            <div key={idx} className="transition-colors">
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between py-4 sm:py-5 text-left text-sm sm:text-base font-bold text-zinc-950 hover:text-blue-600 transition-colors cursor-pointer gap-4 group"
                >
                  <span className="leading-snug">{faq.question}</span>
                  <span
                    className={cn(
                      "size-7 shrink-0 grid place-items-center rounded-full bg-zinc-100 text-zinc-600 group-hover:bg-zinc-200 group-hover:text-zinc-950 transition-[transform,background-color,color] duration-200",
                      isOpen && "rotate-180 bg-zinc-950 text-white group-hover:bg-zinc-900 group-hover:text-white"
                    )}
                  >
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-5 pt-0.5 text-xs sm:text-sm text-zinc-700 leading-relaxed font-medium max-w-3xl">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
