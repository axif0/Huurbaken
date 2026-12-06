"use client";

import { useState } from "react";

type FaqItem = {
  q: string;
  a: string;
};

type Props = {
  eyebrow: string;
  title: string;
  items: readonly FaqItem[];
};

export function FaqAccordion({ eyebrow, title, items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-copper-safe">
              {eyebrow}
            </p>
            <h2 className="mt-2 max-w-[14ch] font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-ink">
              {title}
            </h2>
          </div>

          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {items.map((item, i) => {
              const isOpen = openIndex === i;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left transition-hb hover:text-teal"
                  >
                    <span className="font-display text-[clamp(1.15rem,2vw,1.4rem)] leading-snug text-ink">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-lg leading-none text-ink transition-transform duration-300 ${
                        isOpen ? "rotate-45 border-teal bg-teal text-white" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[58ch] text-[15px] leading-relaxed text-pewter">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
