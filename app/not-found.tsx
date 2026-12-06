import Link from "next/link";
import { headers } from "next/headers";
import { Header } from "@/components/Header";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export default async function RootNotFound() {
  const h = await headers();
  const raw = h.get("x-locale") || "nl";
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main" className="mx-auto max-w-[720px] px-6 pb-24 pt-28 md:px-12">
        <h1 className="font-display text-[clamp(2.2rem,5vw,3.5rem)]">{t.notFound.title}</h1>
        <p className="mt-6 text-pewter">{t.notFound.body}</p>
        <Link href={`/${locale}`} className="btn-primary mt-10 inline-flex transition-hb">
          {t.notFound.cta}
        </Link>
      </main>
    </>
  );
}
