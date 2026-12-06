import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const paths = ["", "how-it-works", "about", "sell", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    const suffix = path ? `/${path}` : "";
    const nl = `${SITE_URL}/nl${suffix}`;
    const en = `${SITE_URL}/en${suffix}`;
    entries.push({
      url: nl,
      lastModified: new Date(),
      alternates: { languages: { nl, en, "x-default": nl } },
    });
    entries.push({
      url: en,
      lastModified: new Date(),
      alternates: { languages: { nl, en, "x-default": nl } },
    });
  }
  return entries;
}
