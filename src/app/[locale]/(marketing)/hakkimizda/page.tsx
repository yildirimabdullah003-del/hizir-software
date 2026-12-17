import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/site/section-header";
import { photos } from "@/content/site/photos";
import { PageIntro } from "@/components/pages/page-intro";
import { ProcessList } from "@/components/pages/process-list";
import { ContactInvite } from "@/components/pages/contact-invite";
import { direction, studioFacts } from "@/content/site";
import { pick } from "@/content/work";
import { absoluteUrl, buildOpenGraph, localeAlternates } from "@/lib/seo";

const PATH = "/hakkimizda";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v4.pages.studio.meta" });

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

export default async function StudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <StudioIntro />
      <Who />
      <ProcessList />
      <Honesty />
      <Direction />
      <ContactInvite />
    </>
  );
}

function StudioIntro() {
  const locale = useLocale();
  const t = useTranslations("v4.pages.studio");
  return (
    <PageIntro
      title={t("title")}
      intro={t("intro")}
      photo={photos.studioTable}
      locale={locale}
      aside={
        <dl className="border-t border-rule pt-3">
          <dt className="text-graphite">{t("cityLabel")}</dt>
          <dd className="text-ink">{pick(studioFacts.city, locale)}</dd>
        </dl>
      }
    />
  );
}

function Who() {
  const t = useTranslations("v4.pages.studio.who");
  return (
    <SectionHeader id="kim" title={t("title")} tone="stone">
      <div className="max-w-[68ch] space-y-5 text-body text-ink">
        <p className="text-lede">{t("body1")}</p>
        <p className="text-graphite">{t("body2")}</p>
      </div>
    </SectionHeader>
  );
}

function Honesty() {
  const t = useTranslations("v4.pages.studio.honesty");
  const kind = useTranslations("v4.common.work.kind");
  return (
    <SectionHeader id="durustluk" title={t("title")} tone="stone">
      <p className="max-w-[68ch] text-lede text-ink">{t("body")}</p>
      <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
        <div className="max-w-[44ch]">
          <dt className="text-lg font-semibold text-ink">{kind("client")}</dt>
          <dd className="mt-2 text-body text-graphite">{t("clientBody")}</dd>
        </div>
        <div className="max-w-[44ch]">
          <dt className="text-lg font-semibold text-ink">{kind("studio")}</dt>
          <dd className="mt-2 text-body text-graphite">{t("studioBody")}</dd>
        </div>
      </dl>
      <p className="mt-10 max-w-[68ch] text-body text-graphite">{t("note")}</p>
      <p className="mt-6 text-body">
        <Link href="/calismalar" className="link text-ink">
          {t("link")}
        </Link>
      </p>
    </SectionHeader>
  );
}

function Direction() {
  const locale = useLocale();
  const t = useTranslations("v4.pages.studio.direction");
  return (
    <SectionHeader id="yon" title={t("title")}>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
        <div className="max-w-[44ch]">
          <dt className="text-base text-graphite">{t("todayLabel")}</dt>
          <dd className="mt-2 text-lede text-ink">{pick(direction.today, locale)}</dd>
        </div>
        <div className="max-w-[44ch]">
          <dt className="text-base text-graphite">{t("longTermLabel")}</dt>
          <dd className="mt-2 text-lede text-ink">{pick(direction.longTerm, locale)}</dd>
        </div>
      </dl>
    </SectionHeader>
  );
}
