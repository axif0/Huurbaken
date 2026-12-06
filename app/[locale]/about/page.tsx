import Image from "next/image";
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
  return buildPageMetadata(raw, "about", t, { title: `${t.about.title} — Huurbaken` });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main">
        <section className="relative min-h-[70svh] overflow-hidden">
          <Image src="/images/street.jpg" alt="" fill priority className="object-cover" sizes="100vw" />
          <div className="panel-scrim absolute inset-0" />
          <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-[1400px] flex-col justify-end px-6 pb-14 pt-28 md:px-12 md:pb-20">
            <h1 className="max-w-[14ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08] text-white">
              {t.about.title}
            </h1>
            <p className="mt-5 max-w-[44ch] text-[15px] text-white/85">{t.about.lead}</p>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28">
          <div className="max-w-3xl space-y-6 text-[16px] leading-relaxed text-graphite">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <h2 className="mt-20 font-display text-[clamp(1.8rem,3.5vw,2.75rem)]">{t.about.valuesTitle}</h2>
          <div className="mt-10">
            {t.about.values.map((v, i) => (
              <div
                key={v.title}
                className="grid gap-3 border-t border-ink/10 py-10 md:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10"
              >
                <span className="text-[13px] font-medium tracking-[0.08em] text-teal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[clamp(1.4rem,2.2vw,2rem)]">{v.title}</h3>
                <p className="max-w-[40ch] text-[15px] leading-relaxed text-pewter">{v.body}</p>
              </div>
            ))}
            <hr className="rule" />
          </div>
        </section>
      </main>
    </>
  );
}
