"use client";

import { useEffect, useState } from "react";

type Props = {
  sub: string;
  cta: string;
};

export function MobileStickyCta({ sub, cta }: Props) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const inquiry = document.getElementById("inquiry");
    let observer: IntersectionObserver | null = null;
    if (inquiry) {
      observer = new IntersectionObserver(
        (entries) => {
          setFormVisible(Boolean(entries[0]?.isIntersecting));
        },
        { threshold: 0.1 },
      );
      observer.observe(inquiry);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !formVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-[600px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-[17px] leading-tight text-ink">Huurbaken</p>
          <p className="truncate text-[12px] text-pewter">{sub}</p>
        </div>
        <a
          href="#inquiry"
          tabIndex={visible ? 0 : -1}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[4px] bg-teal px-5 text-[13px] font-medium text-white transition-hb hover:bg-teal-deep"
        >
          {cta}
        </a>
      </div>
    </div>
  );
}
