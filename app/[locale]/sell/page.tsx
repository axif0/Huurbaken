import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const t = getDictionary(raw);
  return buildPageMetadata(raw, "sell", t, { title: `${t.sell.title} — Huurbaken` });
}

export default async function SellPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t} />
      <main
        id="main"
        className="mx-auto grid max-w-[1400px] gap-14 px-6 pb-24 pt-28 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:px-12 md:pb-32 md:pt-32"
      >
        <div className="md:sticky md:top-28 md:self-start">
          <h1 className="max-w-[12ch] font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.08]">
            {t.sell.title}
          </h1>
          <p className="mt-6 max-w-[36ch] text-[15px] leading-relaxed text-pewter">{t.sell.lead}</p>
        </div>
        <div className="rounded-[4px] bg-ash px-5 py-8 md:px-8 md:py-10">
          <LeadForm locale={locale} t={t} />
        </div>
      </main>
    </>
  );
}
