import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { getDictionary, isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = getDictionary(raw);
  return buildPageMetadata(raw, "how-it-works", t, { title: `${t.how.title} — Huurbaken` });
}

export default async function HowItWorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main" className="mx-auto max-w-[1400px] px-6 pb-24 pt-28 md:px-12 md:pb-32 md:pt-32">
        <h1 className="max-w-[14ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08]">{t.how.title}</h1>
        <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-pewter">{t.how.lead}</p>
        <ol className="mt-16 md:mt-20">
          {t.how.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid gap-3 border-t border-ink/10 py-10 md:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10 md:py-14"
            >
              <span className="text-[13px] font-medium tracking-[0.08em] text-teal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-tight">{step.title}</h2>
              <p className="max-w-[40ch] text-[15px] leading-relaxed text-pewter">{step.body}</p>
            </li>
          ))}
          <hr className="rule" />
        </ol>
        <Link href={localizedPath(locale, "sell")} className="btn-primary mt-14 transition-hb">
          {t.hero.cta}
        </Link>
      </main>
    </>
  );
}
