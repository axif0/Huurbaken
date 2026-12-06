import type { Metadata } from "next";
import type { Dictionary, Locale } from "./i18n";
import { SITE_NAME, SITE_URL } from "./site";

export function buildPageMetadata(
  locale: Locale,
  path: string,
  t: Dictionary,
  overrides?: { title?: string; description?: string },
): Metadata {
  const clean = path.replace(/^\//, "");
  const pathSuffix = clean ? `/${clean}` : "";
  const canonical = `${SITE_URL}/${locale}${pathSuffix}`;
  const title = overrides?.title ?? t.meta.title;
  const description = overrides?.description ?? t.meta.description;
  const ogLocale = locale === "nl" ? "nl_NL" : "en_GB";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        nl: `${SITE_URL}/nl${pathSuffix}`,
        en: `${SITE_URL}/en${pathSuffix}`,
        "x-default": `${SITE_URL}/nl${pathSuffix}`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: SITE_NAME,
      locale: ogLocale,
      alternateLocale: locale === "nl" ? ["en_GB"] : ["nl_NL"],
      images: [{ url: `${SITE_URL}/og.svg`, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og.svg`],
    },
  };
}
