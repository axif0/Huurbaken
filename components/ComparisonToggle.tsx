"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Props = {
  t: Dictionary;
};

export function ComparisonToggle({ t }: Props) {
  const [focus, setFocus] = useState<"direct" | "agent">("direct");

  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-copper-safe">
              {t.comparison.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] text-ink">
              {t.comparison.title}
            </h2>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-pewter">
              {t.comparison.lead}
            </p>
          </div>

          {/* Interactive mode switcher */}
          <div
            role="tablist"
            aria-label={t.comparison.title}
            className="inline-flex w-full rounded-[6px] border border-ink/12 bg-ash p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={focus === "direct"}
              onClick={() => setFocus("direct")}
              className={`min-h-11 flex-1 rounded-[4px] px-4 py-2 text-[13px] font-medium transition-hb sm:flex-none ${
                focus === "direct"
                  ? "bg-teal text-white shadow-xs"
                  : "text-graphite hover:text-ink"
              }`}
            >
              {t.comparison.directLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={focus === "agent"}
              onClick={() => setFocus("agent")}
              className={`min-h-11 flex-1 rounded-[4px] px-4 py-2 text-[13px] font-medium transition-hb sm:flex-none ${
                focus === "agent"
                  ? "bg-ink text-white shadow-xs"
                  : "text-graphite hover:text-ink"
              }`}
            >
              {t.comparison.agentLabel}
            </button>
          </div>
        </div>

        {/* Desktop interactive side-by-side table */}
        <div className="mt-10 hidden overflow-hidden rounded-[6px] border border-ink/10 md:block">
          <div className="grid grid-cols-[1.1fr_1.2fr_1.2fr] border-b border-ink/10 bg-ash/70 text-[13px] font-medium">
            <div className="px-6 py-4 text-pewter" />
            <button
              type="button"
              onClick={() => setFocus("direct")}
              className={`px-6 py-4 text-left transition-hb ${
                focus === "direct" ? "bg-teal text-white" : "text-ink hover:bg-teal/10"
              }`}
            >
              {t.comparison.directLabel}
            </button>
            <button
              type="button"
              onClick={() => setFocus("agent")}
              className={`px-6 py-4 text-left transition-hb ${
                focus === "agent" ? "bg-ink text-white" : "text-pewter hover:bg-ink/5"
              }`}
            >
              {t.comparison.agentLabel}
            </button>
          </div>
          <div className="divide-y divide-ink/8 bg-white">
            {t.comparison.rows.map((row) => (
              <div key={row.metric} className="grid grid-cols-[1.1fr_1.2fr_1.2fr] text-[14px]">
                <div className="px-6 py-5 font-medium text-ink">{row.metric}</div>
                <div
                  onClick={() => setFocus("direct")}
                  className={`cursor-pointer px-6 py-5 transition-hb ${
                    focus === "direct"
                      ? "bg-teal/[0.06] font-medium text-ink"
                      : "text-pewter hover:bg-teal/[0.03]"
                  }`}
                >
                  <span className="mr-2 inline-block text-teal" aria-hidden="true">
                    ✓
                  </span>
                  {row.direct}
                </div>
                <div
                  onClick={() => setFocus("agent")}
                  className={`cursor-pointer px-6 py-5 transition-hb ${
                    focus === "agent"
                      ? "bg-ink/[0.05] font-medium text-ink"
                      : "text-pewter/80 hover:bg-ink/[0.02]"
                  }`}
                >
                  <span className="mr-2 inline-block text-pewter/60" aria-hidden="true">
                    —
                  </span>
                  {row.agent}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile interactive comparison cards */}
        <div className="mt-8 space-y-3 md:hidden">
          {t.comparison.rows.map((row) => (
            <div
              key={row.metric}
              className={`rounded-[6px] border p-4 transition-hb ${
                focus === "direct"
                  ? "border-teal/30 bg-teal/[0.04]"
                  : "border-ink/12 bg-ash/50"
              }`}
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-pewter">
                {row.metric}
              </p>
              <p className="mt-1.5 text-[15px] font-medium text-ink">
                <span
                  className={`mr-2 inline-block ${
                    focus === "direct" ? "text-teal" : "text-pewter"
                  }`}
                  aria-hidden="true"
                >
                  {focus === "direct" ? "✓" : "—"}
                </span>
                {focus === "direct" ? row.direct : row.agent}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
