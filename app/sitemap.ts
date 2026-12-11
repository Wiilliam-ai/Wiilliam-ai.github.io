import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((lang) => ({
    url: `${siteUrl}/${lang}/`,
    changeFrequency: "monthly",
    priority: lang === "es" ? 1 : 0.9,
    alternates: { languages: { es: `${siteUrl}/es/`, en: `${siteUrl}/en/` } },
  }));
}
