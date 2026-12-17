import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeOpening } from "@/components/home/opening";
import { HomeFeaturedWork } from "@/components/home/featured-work";
import {
  HomeDirection,
  HomePalette,
  HomePricing,
  HomeProcess,
  HomeServices,
} from "@/components/home/home-sections";
import { HomeContact } from "@/components/home/contact-block";
import { getSiteContact } from "@/lib/site-contact";
import { absoluteUrl, buildOpenGraph, localeAlternates } from "@/lib/seo";

/**
 * v4 ana sayfa (docs/redesign-v4/DESIGN.md "Bilgi mimarisi"):
 * açılış → işler → ne yapıyoruz → nasıl çalışıyoruz → nasıl fiyatlıyoruz → yön → iletişim.
 * İçerik koddan (src/content) ve messages/v4/<locale>/home.json'dan gelir; eski
 * DB/admin ana sayfa içeriği (getStoredHome/Pricing/Showcase) bilinçli olarak okunmaz.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v4.home.meta" });

  return {
    // Ana sayfa başlığı marka adını zaten içerir; şablon eki eklenmesin.
    title: { absolute: t("title") },
    description: t("description"),
    alternates: {
      canonical: absoluteUrl(locale),
      languages: localeAlternates(),
    },
    openGraph: buildOpenGraph({
      locale,
      title: t("title"),
      description: t("description"),
    }),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // İletişim bilgileri panelden yönetilir (Admin > Ayarlar) — DB-öncelikli, güvenli.
  const contact = await getSiteContact();

  return (
    <>
      <HomeOpening locale={locale} />
      <HomeFeaturedWork locale={locale} />
      <HomeServices locale={locale} />
      <HomeProcess locale={locale} />
      <HomePricing locale={locale} />
      <HomePalette locale={locale} />
      <HomeDirection locale={locale} />
      <HomeContact locale={locale} contact={contact} />
    </>
  );
}
