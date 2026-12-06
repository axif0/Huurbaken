"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Props = {
  t: Dictionary;
};

const CITIES = [
  "Rotterdam",
  "Amsterdam",
  "Utrecht",
  "Den Haag",
  "Eindhoven",
  "Groningen",
  "Haarlem",
] as const;

export function RegionSelector({ t }: Props) {
  const [selected, setSelected] = useState<string>("Rotterdam");

  function handleInquire() {
    const cityValue = selected === "__other__" ? "" : selected;
    window.dispatchEvent(
      new CustomEvent("huurbaken:prefill", {
        detail: { city: cityValue },
      }),
    );
    const el = document.getElementById("inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const isOther = selected === "__other__";

  return (
    <section className="border-t border-ink/8 bg-ash/40">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-12 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-copper-safe">
              {t.regions.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.1] text-ink">
              {t.regions.title}
            </h2>
            <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-pewter">
              {t.regions.lead}
            </p>
          </div>

          <div className="rounded-[6px] border border-ink/10 bg-white p-5 md:p-7">
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.regions.title}>
              {CITIES.map((city) => {
                const active = selected === city;
                return (
                  <button
                    key={city}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelected(city)}
                    className={`min-h-10 rounded-[4px] border px-3.5 py-2 text-[13px] font-medium transition-hb ${
                      active
                        ? "border-teal bg-teal text-white"
                        : "border-ink/12 bg-white text-graphite hover:border-teal/60 hover:text-ink"
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={isOther}
                onClick={() => setSelected("__other__")}
                className={`min-h-10 rounded-[4px] border px-3.5 py-2 text-[13px] font-medium transition-hb ${
                  isOther
                    ? "border-teal bg-teal text-white"
                    : "border-ink/12 bg-white text-graphite hover:border-teal/60 hover:text-ink"
                }`}
              >
                {t.regions.otherLabel}
              </button>
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-ink/8 pt-5 sm:flex-row sm:items-center">
              <p className="text-[14px] leading-relaxed text-graphite">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-teal align-middle" aria-hidden="true" />
                {isOther ? t.regions.otherActive : `${t.regions.activePrefix} ${selected}.`}
              </p>
              <button
                type="button"
                onClick={handleInquire}
                className="btn-primary shrink-0 text-[13px] transition-hb"
              >
                {isOther ? t.hero.cta : `${t.regions.cta} ${selected}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
