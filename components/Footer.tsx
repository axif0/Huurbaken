import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

type Props = {
  locale: Locale;
  t: Dictionary;
};

export function Footer({ locale, t }: Props) {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:px-12 md:py-20">
        <div>
          <p className="font-display text-[2rem] leading-none tracking-normal">Huurbaken</p>
          <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-white/65">{t.footer.tagline}</p>
        </div>
        <div className="text-[14px] leading-relaxed text-white/70">
          <p className="font-medium text-white">{t.footer.company}</p>
          <p className="mt-3">{t.footer.address}</p>
          <p className="mt-3">
            <a className="transition-hb hover:text-white" href="mailto:contact@huurbaken.example">
              contact@huurbaken.example
            </a>
          </p>
          <p className="mt-1">
            <a className="transition-hb hover:text-white" href="tel:+493012345678">
              +49 30 12345678
            </a>
          </p>
          <p className="mt-8">
            <Link href={localizedPath(locale, "privacy")} className="transition-hb hover:text-white">
              {t.nav.privacy}
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-[12px] text-white/40 md:px-12">{t.footer.rights}</div>
    </footer>
  );
}
