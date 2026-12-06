"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  t: Dictionary;
};

type PropertyKind = "apartment" | "house" | "building";

const KIND_MULTIPLIER: Record<PropertyKind, [number, number]> = {
  apartment: [13.5, 16.0],
  house: [14.0, 16.5],
  building: [13.0, 15.5],
};

export function PropertyEstimator({ locale, t }: Props) {
  const [kind, setKind] = useState<PropertyKind>("apartment");
  const [units, setUnits] = useState<number>(2);
  const [monthlyRent, setMonthlyRent] = useState<number>(2200);
  const [applied, setApplied] = useState(false);

  const fmt = new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  const annualRent = monthlyRent * 12;
  const [lowMult, highMult] = KIND_MULTIPLIER[kind];
  const offerLow = Math.round((annualRent * lowMult) / 1000) * 1000;
  const offerHigh = Math.round((annualRent * highMult) / 1000) * 1000;
  const feesSaved = Math.round(((offerLow + offerHigh) / 2) * 0.015 / 100) * 100;

  function applyToForm() {
    window.dispatchEvent(
      new CustomEvent("huurbaken:prefill", {
        detail: { units, monthlyRent },
      }),
    );
    setApplied(true);
    window.setTimeout(() => setApplied(false), 3000);
    const el = document.getElementById("inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const kinds: { key: PropertyKind; label: string }[] = [
    { key: "apartment", label: t.estimator.types.apartment },
    { key: "house", label: t.estimator.types.house },
    { key: "building", label: t.estimator.types.building },
  ];

  return (
    <section className="bg-ash/60">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-copper-safe">
            {t.estimator.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] text-ink">
            {t.estimator.title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-pewter">
            {t.estimator.lead}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          {/* Interactive controls */}
          <div className="rounded-[6px] border border-ink/10 bg-white p-6 md:p-8">
            <div>
              <p className="text-[13px] font-medium text-graphite">{t.estimator.typeLabel}</p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label={t.estimator.typeLabel}>
                {kinds.map((k) => {
                  const selected = kind === k.key;
                  return (
                    <button
                      key={k.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setKind(k.key);
                        if (k.key === "building" && units < 3) setUnits(4);
                      }}
                      className={`min-h-11 rounded-[4px] border px-4 py-2.5 text-[13px] font-medium transition-hb ${
                        selected
                          ? "border-teal bg-teal text-white"
                          : "border-ink/12 bg-white text-graphite hover:border-ink/30 hover:text-ink"
                      }`}
                    >
                      {k.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Units slider + touch steppers */}
            <div className="mt-8">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="est-units" className="text-[13px] font-medium text-graphite">
                  {t.estimator.unitsLabel}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease units"
                    onClick={() => setUnits((u) => Math.max(1, u - 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-ink/15 text-base font-medium text-ink transition-hb hover:border-teal hover:text-teal"
                  >
                    −
                  </button>
                  <span className="min-w-[3rem] text-center font-mono text-[15px] font-semibold text-ink">
                    {units}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase units"
                    onClick={() => setUnits((u) => Math.min(25, u + 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-ink/15 text-base font-medium text-ink transition-hb hover:border-teal hover:text-teal"
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                id="est-units"
                type="range"
                min={1}
                max={25}
                step={1}
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-teal"
              />
              <div className="mt-1 flex justify-between text-[12px] text-pewter/75">
                <span>1</span>
                <span>25+</span>
              </div>
            </div>

            {/* Monthly rent slider + touch steppers */}
            <div className="mt-8">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="est-rent" className="text-[13px] font-medium text-graphite">
                  {t.estimator.rentLabel}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease monthly rent"
                    onClick={() => setMonthlyRent((r) => Math.max(500, r - 250))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-ink/15 text-base font-medium text-ink transition-hb hover:border-teal hover:text-teal"
                  >
                    −
                  </button>
                  <span className="min-w-[5.5rem] text-center font-mono text-[15px] font-semibold text-ink">
                    {fmt.format(monthlyRent)}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase monthly rent"
                    onClick={() => setMonthlyRent((r) => Math.min(25000, r + 250))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-ink/15 text-base font-medium text-ink transition-hb hover:border-teal hover:text-teal"
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                id="est-rent"
                type="range"
                min={500}
                max={25000}
                step={100}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-teal"
              />
              <div className="mt-1 flex justify-between text-[12px] text-pewter/75">
                <span>{fmt.format(500)}</span>
                <span>{fmt.format(25000)}</span>
              </div>
            </div>
          </div>

          {/* Live indicative output */}
          <div className="flex flex-col justify-between rounded-[6px] bg-ink p-6 text-white md:p-8">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/55">
                {t.estimator.offerRange}
              </p>
              <p className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] leading-tight text-white">
                {fmt.format(offerLow)} – {fmt.format(offerHigh)}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/12 pt-6">
                <div>
                  <p className="text-[12px] text-white/55">{t.estimator.annualRent}</p>
                  <p className="mt-1 font-mono text-[17px] font-medium text-white">
                    {fmt.format(annualRent)}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-white/55">{t.estimator.feesSaved}</p>
                  <p className="mt-1 font-mono text-[17px] font-medium text-[#6FE3CC]">
                    {fmt.format(feesSaved)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={applyToForm}
                className="btn-primary w-full justify-center transition-hb sm:w-auto"
              >
                {applied ? t.estimator.applied : t.estimator.cta}
              </button>
              <p className="mt-4 text-[12px] leading-relaxed text-white/50">
                {t.estimator.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
