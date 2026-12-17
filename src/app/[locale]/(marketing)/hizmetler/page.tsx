import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { photos } from "@/content/site/photos";
import { PageIntro } from "@/components/pages/page-intro";
import { ServiceAreaSection } from "@/components/pages/service-area-section";
import { ProcessList } from "@/components/pages/process-list";
import { ContactInvite } from "@/components/pages/contact-invite";
import { serviceAreas } from "@/content/site";
import { absoluteUrl, buildOpenGraph, localeAlternates } from "@/lib/seo";

const PATH = "/hizmetler";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v4.pages.services.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: absoluteUrl(locale, PATH),
      languages: localeAlternates(PATH),
    },
    openGraph: buildOpenGraph({
      locale,
      path: PATH,
      title: t("title"),
      description: t("description"),
    }),
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ServicesIntro />
      {serviceAreas.map((area, i) => (
        <ServiceAreaSection key={area.id} area={area} tone={i % 2 === 0 ? "stone" : "paper"} />
      ))}
      <ProcessList tone={serviceAreas.length % 2 === 0 ? "stone" : "paper"} />
      <ContactInvite />
    </>
  );
}

function ServicesIntro() {
  const t = useTranslations("v4.pages.services");
  const locale = useLocale();
  return <PageIntro title={t("title")} intro={t("intro")} photo={photos.servicesRoom} locale={locale} />;
}
