import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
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
  return buildPageMetadata(raw, "privacy", t, { title: `${t.privacy.title} — Huurbaken` });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main" className="mx-auto max-w-[720px] px-6 pb-24 pt-28 md:px-12 md:pb-32 md:pt-32">
        <h1 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.08]">{t.privacy.title}</h1>
        <p className="mt-6 text-[15px] leading-relaxed text-pewter">{t.privacy.intro}</p>
        <h2 className="mt-12 font-display text-2xl">{t.privacy.collectTitle}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-pewter">{t.privacy.collectBody}</p>
        <h2 className="mt-10 font-display text-2xl">{t.privacy.whyTitle}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-pewter">{t.privacy.whyBody}</p>
        <h2 className="mt-10 font-display text-2xl">{t.privacy.retainTitle}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-pewter">{t.privacy.retainBody}</p>
        <h2 className="mt-10 font-display text-2xl">{t.privacy.contactTitle}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-pewter">{t.privacy.contactBody}</p>
      </main>
    </>
  );
}
