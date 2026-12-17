import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";

/**
 * Bir locale + yol için mutlak (canonical) URL üretir.
 * path "" ise ana sayfa, aksi halde "/hizmetler" gibi baştan "/" ile verilir.
 */
export function absoluteUrl(locale: string, path = "") {
  return `${siteConfig.url}/${locale}${path}`;
}

/**
 * hreflang alternates map'i: her locale için aynı sayfanın URL'si.
 * next-intl localePrefix "always" olduğundan her dil kendi önekiyle listelenir.
 * `x-default` dil eşleşmeyen ziyaretçiler için varsayılan dile (tr) işaret eder.
 */
export function localeAlternates(path = "") {
  return {
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, absoluteUrl(locale, path)])
    ),
    "x-default": absoluteUrl(routing.defaultLocale, path),
  };
}

/** Marka adı çevrilmez; messages/v4/<locale>/common.json → site.name ile aynı. */
export const SITE_NAME = "HIZIR Software";

/** next-intl locale → Open Graph locale (dil_BÖLGE). */
export function ogLocale(locale: string) {
  return locale === "tr" ? "tr_TR" : "en_US";
}

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * Sayfa düzeyi openGraph. Next metadata'yı sığ birleştirir: bir sayfa
 * `openGraph` tanımlayınca layout'taki siteName/locale/type düşer. Bu yardımcı
 * ortak alanları her seferinde yeniden kurar. Sayfa openGraph tanımlayınca
 * [locale]/opengraph-image.tsx dosya görseli de devralınmadığından, görsel
 * verilmezse o dilin OG görseli açıkça eklenir.
 */
export function buildOpenGraph({
  locale,
  path = "",
  title,
  description,
  type = "website",
  images,
}: {
  locale: string;
  path?: string;
  title: string;
  description: string;
  type?: "website" | "article";
  images?: OpenGraph["images"];
}): OpenGraph {
  return {
    type,
    siteName: SITE_NAME,
    locale: ogLocale(locale),
    alternateLocale: routing.locales.filter((l) => l !== locale).map(ogLocale),
    url: absoluteUrl(locale, path),
    title,
    description,
    images: images ?? [
      {
        url: `${siteConfig.url}/${locale}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  };
}
