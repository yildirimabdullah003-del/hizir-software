import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPublishedWork } from "@/lib/work";
import { absoluteUrl, localeAlternates } from "@/lib/seo";

// v4 bilgi mimarisi (docs/redesign-v4/DESIGN.md). Eski /hizmetler/<slug>
// adresleri /hizmetler'e yönlendirildiği için listede yok. Yayınlanmamış
// işler (published: false) getPublishedWork() tarafından zaten dışarıda kalır.
const paths = async () => [
  "",
  "/calismalar",
  ...(await getPublishedWork()).map((work) => `/calismalar/${work.slug}`),
  "/hizmetler",
  "/hakkimizda",
  "/iletisim",
  "/gizlilik",
  "/kullanim-kosullari",
];

// Sabit tarih: her istekte değişen lastModified arama motorlarına yanlış sinyal verir.
// İçerik güncellendiğinde elle ileri alınır.
const LAST_MODIFIED = new Date("2026-12-24");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const list = await paths();
  return routing.locales.flatMap((locale) =>
    list.map((path) => ({
      url: absoluteUrl(locale, path),
      lastModified: LAST_MODIFIED,
      alternates: { languages: localeAlternates(path) },
    }))
  );
}
