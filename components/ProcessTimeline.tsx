"use client";

import { useEffect, useRef, useState } from "react";

type Step = {
  duration: string;
  title: string;
  body: string;
};

type Props = {
  steps: readonly Step[];
};

export function ProcessTimeline({ steps }: Props) {
  const [reached, setReached] = useState<number>(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setReached(steps.length - 1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
          if (!Number.isNaN(idx)) {
            setReached((prev) => Math.max(prev, idx));
          }
        }
      },
      { rootMargin: "-15% 0px -20% 0px", threshold: 0.2 },
    );

    for (const el of itemRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [steps.length]);

  const progressPct = steps.length > 1 ? Math.round((reached / (steps.length - 1)) * 100) : 100;

  return (
    <div className="relative mt-16 md:mt-20">
      {/* Vertical ladder rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[23px] top-6 w-[2px] bg-ink/10 md:left-[27px]"
      >
        <div
          className="w-full bg-teal transition-all duration-700 ease-out"
          style={{ height: `${progressPct}%` }}
        />
      </div>

      <ol className="space-y-8 md:space-y-10">
        {steps.map((step, i) => {
          const active = i <= reached;
          return (
            <li
              key={step.title}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-step-index={i}
              onMouseEnter={() => setReached((prev) => Math.max(prev, i))}
              className="relative grid grid-cols-[48px_minmax(0,1fr)] items-start gap-5 md:grid-cols-[56px_minmax(0,1fr)] md:gap-8"
            >
              {/* Stepped milestone node */}
              <div className="relative z-10 flex justify-center pt-5">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full border text-[13px] font-semibold tracking-[0.06em] transition-all duration-500 md:h-14 md:w-14 ${
                    active
                      ? "scale-100 border-teal bg-teal text-white shadow-[0_0_0_6px_rgb(15_107_92/0.12)]"
                      : "scale-95 border-ink/15 bg-white text-pewter"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Step card with subtle staggered reveal */}
              <div
                style={{ transitionDelay: `${Math.min(i * 60, 180)}ms` }}
                className={`rounded-[6px] border px-6 py-7 transition-all duration-700 md:px-9 md:py-9 ${
                  active
                    ? "translate-y-0 border-ink/10 bg-white opacity-100 shadow-[0_10px_30px_rgb(23_26_32/0.05)]"
                    : "translate-y-5 border-ink/8 bg-ash/60 opacity-65"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-[4px] bg-sand px-2.5 py-1 text-[12px] font-medium tracking-[0.04em] text-copper-safe">
                    {step.duration}
                  </span>
                  <span className="text-[12px] font-medium tracking-[0.08em] text-pewter/70">
                    {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight text-ink">
                  {step.title}
                </h2>
                <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-pewter">{step.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
