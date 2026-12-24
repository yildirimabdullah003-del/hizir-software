import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { absoluteUrl, buildOpenGraph, localeAlternates } from "@/lib/seo";
import { getPublishedWork } from "@/lib/work";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { WorkCard } from "@/components/site/work-card";
import { Button } from "@/components/site/button";

const PATH = "/calismalar";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v4.work.list" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: absoluteUrl(locale, PATH),
      languages: localeAlternates(PATH),
    },
    openGraph: buildOpenGraph({
      locale,
      path: PATH,
      title: t("metaTitle"),
      description: t("metaDescription"),
    }),
  };
}

/** Tüm yayınlanan işler, filtre yok: ilki tam genişlik, gerisi iki kolon. */
export default async function WorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav] = await Promise.all([
    getTranslations("v4.work.list"),
    getTranslations("v4.common.nav"),
  ]);
  const [first, ...rest] = await getPublishedWork();

  return (
    <>
      <Container className="pt-16 md:pt-24">
        <Grid className="gap-y-6">
          <h1 className="font-display text-headline text-ink md:col-span-9">
            {t("title")}
          </h1>
          <p className="max-w-[68ch] text-lede text-graphite md:col-span-7">
            {t("intro")}
          </p>
        </Grid>
      </Container>

      <Container className="pt-14 pb-20 md:pt-20 md:pb-28">
        {first ? (
          <WorkCard work={first} size="large" priority headingLevel="h2" />
        ) : null}
        {rest.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-20 md:grid-cols-2 md:gap-y-20">
            {rest.map((work) => (
              <WorkCard key={work.slug} work={work} headingLevel="h2" />
            ))}
          </div>
        ) : null}
      </Container>

      <section aria-labelledby="isler-kapanis" className="pb-24 md:pb-32">
        <Container>
          <Grid className="gap-y-6">
            <h2
              id="isler-kapanis"
              className="font-display text-title text-ink md:col-span-6"
            >
              {t("closingTitle")}
            </h2>
            <div className="md:col-span-6">
              <p className="max-w-[68ch] text-body text-graphite">{t("closingBody")}</p>
              <Button href="/iletisim" className="mt-6">
                {tNav("cta")}
              </Button>
            </div>
          </Grid>
        </Container>
      </section>
    </>
  );
}
