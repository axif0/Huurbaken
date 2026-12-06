import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparisonToggle } from "@/components/ComparisonToggle";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { PropertyEstimator } from "@/components/PropertyEstimator";
import { RegionSelector } from "@/components/RegionSelector";
import { WhyTimeline } from "@/components/WhyTimeline";
import { getDictionary, isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata(raw, "", getDictionary(raw));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t} variant="overlay" />
      <main id="main">
        <section className="section-panel">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            className="hero-media object-cover"
            sizes="100vw"
          />
          <div className="panel-scrim absolute inset-0" />
          <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col justify-end px-6 pb-16 pt-28 md:px-12 md:pb-24">
            <p className="animate-rise text-[17px] font-medium text-white/90">Huurbaken</p>
            <h1 className="animate-rise-d1 mt-3 max-w-[18ch] font-display text-[clamp(2.75rem,7.2vw,5.5rem)] leading-[1.08] text-white">
              {t.hero.headline}
            </h1>
            <p className="animate-rise-d2 mt-5 max-w-[40ch] text-[15px] leading-relaxed text-white/85 md:text-base">
              {t.hero.sub}
            </p>
            <div className="animate-rise-d3 mt-9 flex flex-wrap gap-3">
              <Link href={localizedPath(locale, "sell")} className="btn-primary transition-hb">
                {t.hero.cta}
              </Link>
              <Link href={localizedPath(locale, "how-it-works")} className="btn-secondary-ghost transition-hb">
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-ink text-white">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">
            {t.stats.map((stat) => (
              <div key={stat.label} className="px-6 py-6 md:px-10 md:py-8">
                <p className="font-display text-[clamp(1.45rem,2.4vw,2rem)] leading-none text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-white/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-canvas">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.12] text-ink">
                {t.why.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-pewter">{t.why.lead}</p>
            </div>
            <WhyTimeline items={t.why.items} />
          </div>
        </section>

        <PropertyEstimator locale={locale} t={t} />

        <ComparisonToggle t={t} />

        <RegionSelector t={t} />

        <section className="relative min-h-[60svh] overflow-hidden">
          <Image
            src="/images/street.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="panel-scrim absolute inset-0" />
          <div className="relative z-10 mx-auto flex min-h-[60svh] w-full max-w-[1400px] flex-col items-start justify-end px-6 pb-16 pt-24 md:px-12 md:pb-24">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.08] text-white">
              {t.teaser.title}
            </h2>
            <p className="mt-5 max-w-[34ch] text-[15px] text-white/85">{t.teaser.body}</p>
            <Link href={localizedPath(locale, "how-it-works")} className="btn-secondary mt-9 transition-hb">
              {t.teaser.cta}
            </Link>
          </div>
        </section>

        <FaqAccordion eyebrow={t.faq.eyebrow} title={t.faq.title} items={t.faq.items} />

        <section id="inquiry" className="bg-sand">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-12 md:py-32">
            <div className="flex flex-col justify-between gap-10">
              <div>
                <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-copper-safe">
                  Huurbaken
                </p>
                <h2 className="mt-3 max-w-[14ch] font-display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.08] text-ink">
                  {t.finalCta.title}
                </h2>
                <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-graphite">
                  {t.finalCta.body}
                </p>
                <p className="mt-4 max-w-[38ch] text-[14px] leading-relaxed text-pewter">
                  {t.sell.lead}
                </p>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px]">
                <Image
                  src="/images/facade.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 42vw, 100vw"
                />
              </div>
            </div>
            <div className="rounded-[4px] border border-ink/8 bg-white px-5 py-8 shadow-[0_8px_30px_rgb(23_26_32/0.06)] md:px-8 md:py-10">
              <LeadForm locale={locale} t={t} />
            </div>
          </div>
        </section>
      </main>
      <MobileStickyCta sub={t.stickyCta.sub} cta={t.stickyCta.cta} />
    </>
  );
}
