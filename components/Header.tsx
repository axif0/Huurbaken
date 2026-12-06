"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

type Props = {
  locale: Locale;
  t: Dictionary;
  variant?: "overlay" | "solid";
};

function HeaderInner({ locale, t, variant = "solid" }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const searchParams = useSearchParams();
  const other: Locale = locale === "nl" ? "en" : "nl";
  const rest = pathname.replace(/^\/(nl|en)/, "") || "";
  const qs = searchParams?.toString();
  const otherHref = `/${other}${rest}${qs ? `?${qs}` : ""}`;
  const overlay = variant === "overlay" && !scrolled && !open;
  const links = [
    { href: localizedPath(locale), label: t.nav.home },
    { href: localizedPath(locale, "how-it-works"), label: t.nav.how },
    { href: localizedPath(locale, "about"), label: t.nav.about },
    { href: localizedPath(locale, "sell"), label: t.nav.sell },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-hb ${
        overlay ? "bg-transparent" : "border-b border-ink/8 bg-white/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-6 md:h-16 md:px-12">
        <Link href={localizedPath(locale)} className="relative z-10 block h-11 w-[132px]">
          <Image
            src="/brand/logo.svg"
            alt="Huurbaken"
            fill
            sizes="132px"
            className={`object-contain object-left transition-hb ${overlay ? "brightness-0 invert" : ""}`}
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link inline-flex min-h-11 items-center transition-hb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                overlay ? "text-white/90 hover:text-white" : "text-graphite hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={otherHref}
            className={`nav-link inline-flex min-h-11 items-center uppercase tracking-[0.06em] transition-hb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
              overlay ? "text-white/90" : "text-graphite"
            }`}
            hrefLang={other}
          >
            {other.toUpperCase()}
          </Link>
        </nav>

        <button
          type="button"
          className={`relative z-10 inline-flex min-h-11 min-w-11 items-center justify-center nav-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal md:hidden ${
            overlay ? "text-white" : "text-ink"
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t.nav.close : t.nav.menu}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-ink/8 bg-white px-6 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link inline-flex min-h-11 items-center text-ink"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={otherHref}
              className="nav-link inline-flex min-h-11 items-center text-copper-safe"
              onClick={() => setOpen(false)}
            >
              {other.toUpperCase()}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function Header(props: Props) {
  return (
    <Suspense fallback={<header className="fixed inset-x-0 top-0 z-50 h-14 bg-white/80" />}>
      <HeaderInner {...props} />
    </Suspense>
  );
}
