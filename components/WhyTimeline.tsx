"use client";

import { useEffect, useRef, useState } from "react";

type Item = {
  title: string;
  body: string;
};

type Props = {
  items: readonly Item[];
};

export function WhyTimeline({ items }: Props) {
  const [reached, setReached] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setReached(items.length - 1);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    let timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        timers = items.map((_, i) =>
          window.setTimeout(() => {
            setReached((prev) => Math.max(prev, i));
          }, i * 220),
        );
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      for (const id of timers) window.clearTimeout(id);
    };
  }, [items]);

  const progressPct =
    reached <= 0 || items.length <= 1 ? 0 : Math.round((reached / (items.length - 1)) * 100);

  return (
    <div ref={containerRef} className="relative mt-10 md:mt-12">
      {/* Desktop horizontal rail connecting the 3 milestone nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-5 hidden h-[2px] bg-ink/10 md:block"
      >
        <div
          className="h-full bg-teal transition-all duration-700 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Mobile compact vertical rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-[19px] top-5 w-[2px] bg-ink/10 md:hidden"
      >
        <div
          className="w-full bg-teal transition-all duration-700 ease-out"
          style={{ height: `${progressPct}%` }}
        />
      </div>

      <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
        {items.map((item, i) => {
          const active = i <= reached;
          return (
            <li
              key={item.title}
              onMouseEnter={() => setReached((prev) => Math.max(prev, i))}
              className="relative grid grid-cols-[40px_minmax(0,1fr)] items-start gap-4 md:flex md:flex-col md:items-start md:gap-5"
            >
              {/* Node */}
              <div className="relative z-10 flex w-10 justify-center pt-1 md:w-full md:pt-0">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-[12px] font-semibold tracking-[0.06em] transition-all duration-500 ${
                    active
                      ? "scale-100 border-teal bg-teal text-white shadow-[0_0_0_5px_rgb(15_107_92/0.12)]"
                      : "scale-95 border-ink/15 bg-white text-pewter"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Compact card */}
              <div
                className={`w-full rounded-[6px] border px-5 py-5 transition-all duration-600 md:h-full md:px-6 md:py-6 ${
                  active
                    ? "translate-y-0 border-ink/10 bg-white opacity-100 shadow-[0_8px_24px_rgb(23_26_32/0.04)]"
                    : "translate-y-3 border-ink/8 bg-ash/50 opacity-60"
                }`}
              >
                <h3 className="font-display text-[clamp(1.3rem,2vw,1.65rem)] leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-pewter">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
