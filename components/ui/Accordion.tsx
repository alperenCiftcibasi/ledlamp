"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  question: string;
  answer: string;
}

/**
 * SSS listesi. İlk madde açık başlar; aynı anda tek madde açık kalır.
 * Sunucu tarafında da tüm cevaplar HTML'e basılır (SEO için görünürlük),
 * kapalı maddeler yalnızca yükseklik animasyonuyla gizlenir.
 */
export function Accordion({
  items,
  tone = "light",
  className,
}: {
  items: readonly AccordionItem[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const dark = tone === "dark";

  return (
    <div className={cn("divide-y", dark ? "divide-white/10" : "divide-ink-200", className)}>
      {items.map((item, index) => {
        const open = openIndex === index;

        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium transition-colors",
                  dark ? "text-white hover:text-brand-300" : "text-ink-900 hover:text-brand-700",
                )}
              >
                {item.question}
                <ChevronDown
                  className={cn(
                    "size-5 shrink-0 transition-transform duration-300",
                    open && "rotate-180",
                    dark ? "text-brand-300" : "text-brand-600",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className={cn("pb-5 leading-relaxed", dark ? "text-ink-300" : "text-ink-600")}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
