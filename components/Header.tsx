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
  const rest = pathname.replace(/^\/(nl|en)/, "") || "";
  const qs = searchParams?.toString();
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
        overlay
          ? "bg-gradient-to-b from-ink/55 via-ink/25 to-transparent"
          : "border-b border-ink/8 bg-white/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-6 md:h-16 md:px-12">
        <Link href={localizedPath(locale)} className="relative z-10 block h-12 w-[168px] md:w-[184px]">
          <Image
            src="/brand/logo.svg"
            alt="Huurbaken"
            fill
            sizes="184px"
            className={`object-contain object-left transition-hb ${overlay ? "brightness-0 invert" : ""}`}
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link inline-flex min-h-11 items-center transition-hb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                  active
                    ? overlay
                      ? "text-white underline underline-offset-8 decoration-white/70"
                      : "text-ink underline underline-offset-8 decoration-teal"
                    : overlay
                      ? "text-white/85 hover:text-white"
                      : "text-graphite hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <div
            className={`inline-flex min-h-11 items-center gap-1.5 text-[13px] tracking-[0.06em] ${
              overlay ? "text-white/60" : "text-pewter"
            }`}
            role="group"
            aria-label="Language"
          >
            <Link
              href={`/nl${rest}${qs ? `?${qs}` : ""}`}
              hrefLang="nl"
              aria-current={locale === "nl" ? "true" : undefined}
              className={`px-1 py-1 transition-hb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                locale === "nl"
                  ? overlay
                    ? "font-semibold text-white"
                    : "font-semibold text-ink"
                  : overlay
                    ? "hover:text-white"
                    : "hover:text-ink"
              }`}
            >
              NL
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/en${rest}${qs ? `?${qs}` : ""}`}
              hrefLang="en"
              aria-current={locale === "en" ? "true" : undefined}
              className={`px-1 py-1 transition-hb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                locale === "en"
                  ? overlay
                    ? "font-semibold text-white"
                    : "font-semibold text-ink"
                  : overlay
                    ? "hover:text-white"
                    : "hover:text-ink"
              }`}
            >
              EN
            </Link>
          </div>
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
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link inline-flex min-h-11 items-center ${
                    active ? "font-semibold text-teal" : "text-ink"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              );
            })}
            <div className="mt-1 flex items-center gap-3 border-t border-ink/8 pt-2">
              <Link
                href={`/nl${rest}${qs ? `?${qs}` : ""}`}
                hrefLang="nl"
                aria-current={locale === "nl" ? "true" : undefined}
                className={`nav-link inline-flex min-h-11 items-center ${
                  locale === "nl" ? "font-semibold text-teal" : "text-graphite"
                }`}
                onClick={() => setOpen(false)}
              >
                NL
              </Link>
              <span className="text-ink/25" aria-hidden="true">/</span>
              <Link
                href={`/en${rest}${qs ? `?${qs}` : ""}`}
                hrefLang="en"
                aria-current={locale === "en" ? "true" : undefined}
                className={`nav-link inline-flex min-h-11 items-center ${
                  locale === "en" ? "font-semibold text-teal" : "text-graphite"
                }`}
                onClick={() => setOpen(false)}
              >
                EN
              </Link>
            </div>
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
