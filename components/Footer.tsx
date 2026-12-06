import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

type Props = {
  locale: Locale;
  t: Dictionary;
};

export function Footer({ locale, t }: Props) {
  const navLinks = [
    { href: localizedPath(locale), label: t.nav.home },
    { href: localizedPath(locale, "how-it-works"), label: t.nav.how },
    { href: localizedPath(locale, "about"), label: t.nav.about },
    { href: localizedPath(locale, "sell"), label: t.nav.sell },
    { href: localizedPath(locale, "privacy"), label: t.nav.privacy },
  ];

  const socials = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4V9Z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24V9.6H7.4v3.2h2.78V21h3.32Z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 7.2A4.8 4.8 0 1 0 16.8 12 4.81 4.81 0 0 0 12 7.2Zm0 7.9A3.1 3.1 0 1 1 15.1 12 3.1 3.1 0 0 1 12 15.1Zm6.1-8.1a1.12 1.12 0 1 1-1.12-1.12A1.12 1.12 0 0 1 18.1 7ZM12 2.2c-2.66 0-3 0-4.04.06a7.2 7.2 0 0 0-2.38.46 4.8 4.8 0 0 0-1.74 1.13A4.8 4.8 0 0 0 2.71 5.6a7.2 7.2 0 0 0-.46 2.38C2.2 9.02 2.2 9.35 2.2 12s0 3 .06 4.04a7.2 7.2 0 0 0 .46 2.38 4.8 4.8 0 0 0 1.13 1.74 4.8 4.8 0 0 0 1.74 1.13 7.2 7.2 0 0 0 2.38.46c1.04.05 1.38.06 4.04.06s3 0 4.04-.06a7.2 7.2 0 0 0 2.38-.46 5 5 0 0 0 2.87-2.87 7.2 7.2 0 0 0 .46-2.38c.05-1.04.06-1.38.06-4.04s0-3-.06-4.04a7.2 7.2 0 0 0-.46-2.38 5 5 0 0 0-2.87-2.87 7.2 7.2 0 0 0-2.38-.46C15 2.2 14.66 2.2 12 2.2Zm0 1.76c2.62 0 2.93 0 3.96.06a5.4 5.4 0 0 1 1.82.34 3.24 3.24 0 0 1 1.86 1.86 5.4 5.4 0 0 1 .34 1.82c.05 1.03.06 1.34.06 3.96s0 2.93-.06 3.96a5.4 5.4 0 0 1-.34 1.82 3.24 3.24 0 0 1-1.86 1.86 5.4 5.4 0 0 1-1.82.34c-1.03.05-1.34.06-3.96.06s-2.93 0-3.96-.06a5.4 5.4 0 0 1-1.82-.34 3.24 3.24 0 0 1-1.86-1.86 5.4 5.4 0 0 1-.34-1.82c-.05-1.03-.06-1.34-.06-3.96s0-2.93.06-3.96a5.4 5.4 0 0 1 .34-1.82 3.24 3.24 0 0 1 1.86-1.86 5.4 5.4 0 0 1 1.82-.34c1.03-.05 1.34-.06 3.96-.06Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_0.8fr_1fr] md:px-12 md:py-20">
        <div>
          <Link href={localizedPath(locale)} className="relative block h-11 w-[176px]">
            <Image
              src="/brand/logo.svg"
              alt="Huurbaken"
              fill
              sizes="176px"
              className="object-contain object-left brightness-0 invert"
            />
          </Link>
          <p className="mt-4 max-w-[36ch] text-[14px] leading-relaxed text-white/65">{t.footer.tagline}</p>
          <div className="mt-6 flex items-center gap-3" aria-label={t.footer.socialLabel}>
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.name} (demo)`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/15 text-white/75 transition-hb hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="text-[14px]">
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/45">{t.footer.navTitle}</p>
          <ul className="mt-4 space-y-2.5 text-white/75">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-hb hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-2 text-[12px] tracking-[0.06em] text-white/50">
            <Link
              href="/nl"
              hrefLang="nl"
              className={`transition-hb ${locale === "nl" ? "font-semibold text-white" : "hover:text-white"}`}
            >
              NL
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/en"
              hrefLang="en"
              className={`transition-hb ${locale === "en" ? "font-semibold text-white" : "hover:text-white"}`}
            >
              EN
            </Link>
          </div>
        </div>

        <div className="text-[14px] leading-relaxed text-white/70">
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/45">{t.footer.contactTitle}</p>
          <p className="mt-4 font-medium text-white">{t.footer.company}</p>
          <p className="mt-1.5">{t.footer.address}</p>
          <p className="mt-1.5 text-white/55">{t.footer.hours}</p>
          <p className="mt-4">
            <a className="transition-hb hover:text-white" href="mailto:contact@huurbaken.example">
              contact@huurbaken.example
            </a>
          </p>
          <p className="mt-1">
            <a className="transition-hb hover:text-white" href="tel:+493012345678">
              +49 30 12345678
            </a>
          </p>
          <p className="mt-4 text-[12px] text-white/45">{t.footer.register}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-4 text-[12px] text-white/45 md:px-12">
          <span>{t.footer.rights}</span>
          <Link href={localizedPath(locale, "privacy")} className="transition-hb hover:text-white/80">
            {t.nav.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
