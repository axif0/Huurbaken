import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-teal focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.nav.skip}
      </a>
      {children}
      <Footer locale={locale} t={t} />
    </>
  );
}
