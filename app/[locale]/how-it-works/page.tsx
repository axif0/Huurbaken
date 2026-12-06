import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ProcessTimeline } from "@/components/ProcessTimeline";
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
      <main id="main" className="bg-ash/40">
        <div className="mx-auto max-w-[1040px] px-6 pb-24 pt-28 md:px-12 md:pb-32 md:pt-36">
          <p className="animate-rise text-[13px] font-medium uppercase tracking-[0.08em] text-copper-safe">
            Huurbaken
          </p>
          <h1 className="animate-rise-d1 mt-3 max-w-[14ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08] text-ink">
            {t.how.title}
          </h1>
          <p className="animate-rise-d2 mt-6 max-w-[46ch] text-[15px] leading-relaxed text-pewter">
            {t.how.lead}
          </p>

          <ProcessTimeline steps={t.how.steps} />

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[6px] bg-sand px-6 py-9 md:mt-20 md:flex-row md:items-center md:px-10 md:py-11">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-tight text-ink">
                {t.finalCta.title}
              </h2>
              <p className="mt-2 max-w-[42ch] text-[15px] text-graphite">{t.finalCta.body}</p>
            </div>
            <Link href={localizedPath(locale, "sell")} className="btn-primary shrink-0 transition-hb">
              {t.hero.cta}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
