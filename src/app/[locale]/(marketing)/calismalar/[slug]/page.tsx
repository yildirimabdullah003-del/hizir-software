import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { absoluteUrl, buildOpenGraph, localeAlternates } from "@/lib/seo";
import { getCodeWork, pick } from "@/content/work";
import { getNextWork, getWork } from "@/lib/work";
import { Button } from "@/components/site/button";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { SectionHeader } from "@/components/site/section-header";
import { WorkMedia } from "@/components/site/work-media";
import { WorkCard } from "@/components/site/work-card";
import { CreativeWorkJsonLd } from "@/components/seo/creative-work-json-ld";
import { CaseFacts } from "@/components/work/case-facts";
import { CaseNotes } from "@/components/work/case-notes";
import {
  CaseImage,
  FULL_WIDTH_SIZES,
  MOBILE_SCREEN_SIZES,
} from "@/components/work/case-image";

type Params = Promise<{ locale: string; slug: string }>;

// Kodda yayında olan işler; bilinmeyen slug ve panelden gizlenen iş 404 verir.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getCodeWork().map((work) => ({ locale, slug: work.slug }))
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const work = await getWork(slug);
  if (!work) return {};

  const path = `/calismalar/${work.slug}`;
  const title = `${work.client} — ${pick(work.title, locale)}`;
  const description = pick(work.summary, locale);
  const image = {
    url: `${siteConfig.url}${work.cover.src}`,
    width: work.cover.width,
    height: work.cover.height,
    alt: pick(work.cover.alt, locale),
  };

  return {
    title,
    description,
    alternates: {
      canonical: absoluteUrl(locale, path),
      languages: localeAlternates(path),
    },
    openGraph: buildOpenGraph({
      locale,
      path,
      type: "article",
      title,
      description,
      images: [image],
    }),
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function CasePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const work = await getWork(slug);
  if (!work) notFound();

  const t = await getTranslations("v4.work.case");
  const next = await getNextWork(work.slug);

  // Kapak çoğu vakada ilk ekranın kopyası (aynı kare, aynı alt metin);
  // galeride ikinci kez gösterilmez.
  const coverAlt = work.cover.alt.tr;
  const desktop = work.images.filter(
    (img) => img.device === "desktop" && img.alt.tr !== coverAlt
  );
  const mobile = work.images.filter((img) => img.device === "mobile");

  return (
    <article>
      <CreativeWorkJsonLd work={work} locale={locale} />
      <Container className="pt-16 md:pt-24">
        <Grid className="gap-y-6">
          <h1 className="font-display text-headline text-balance text-ink md:col-span-9">
            {work.client} — {pick(work.title, locale)}
          </h1>
          <p className="max-w-[68ch] text-lede text-graphite md:col-span-7">
            {pick(work.summary, locale)}
          </p>
          {work.liveUrl ? (
            <p className="md:col-span-12">
              <Button href={work.liveUrl.href} variant="secondary" external>
                {pick(work.liveUrl.label, locale)}
                <span className="sr-only"> {t("opensInNewTab")}</span>
              </Button>
            </p>
          ) : null}
        </Grid>

        <section aria-labelledby="kunye-baslik" className="mt-14 md:mt-20">
          <h2 id="kunye-baslik" className="sr-only">
            {t("factsTitle")}
          </h2>
          <CaseFacts work={work} />
        </section>

        <figure className="mt-14 md:mt-20">
          <WorkMedia
            work={work}
            locale={locale}
            sizes={FULL_WIDTH_SIZES}
            showFeature
            priority
          />
          {work.sampleData || work.redacted || work.generatedImagery ? (
            <figcaption>
              <CaseNotes work={work} className="mt-3" />
            </figcaption>
          ) : null}
        </figure>
      </Container>

      <SectionHeader id="sorun" title={t("challenge")} className="pb-0 md:pb-0">
        <p className="max-w-[68ch] text-body text-ink">{pick(work.challenge, locale)}</p>
      </SectionHeader>

      <SectionHeader id="yaklasim" title={t("approach")} className="pb-0 md:pb-0">
        <p className="max-w-[68ch] text-body text-ink">{pick(work.approach, locale)}</p>
      </SectionHeader>

      <SectionHeader id="one-cikanlar" title={t("highlights")}>
        <ul className="max-w-[68ch] space-y-4 text-body text-ink">
          {work.highlights.map((item, i) => (
            <li key={i}>{pick(item, locale)}</li>
          ))}
        </ul>
      </SectionHeader>

      {desktop.length > 0 || mobile.length > 0 ? (
        <section aria-labelledby="ekranlar-baslik" className="pb-20 md:pb-28">
          <Container>
            <Grid className="gap-y-2">
              <h2
                id="ekranlar-baslik"
                className="text-base font-semibold text-ink md:col-span-3"
              >
                {t("screens")}
              </h2>
              <CaseNotes work={work} className="md:col-span-9" />
            </Grid>

            <div className="mt-8 space-y-6 md:space-y-8">
              {desktop.map((image) => (
                <CaseImage
                  key={image.src}
                  image={image}
                  locale={locale}
                  sizes={FULL_WIDTH_SIZES}
                />
              ))}
            </div>

            {mobile.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-6 md:mt-8 md:grid-cols-12">
                {mobile.map((image) => (
                  <CaseImage
                    key={image.src}
                    image={image}
                    locale={locale}
                    sizes={MOBILE_SCREEN_SIZES}
                    className="md:col-span-3"
                  />
                ))}
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="sonraki-is-baslik" className="py-20 md:py-28">
        <Container>
          <Grid className="gap-y-6">
            <div className="md:col-span-3">
              <h2 id="sonraki-is-baslik" className="text-base font-semibold text-ink">
                {t("next")}
              </h2>
              <p className="mt-2 text-[15px]">
                <Link href="/calismalar" className="link text-graphite">
                  {t("allWork")}
                </Link>
              </p>
            </div>
            <WorkCard work={next} className="md:col-span-6" />
          </Grid>
        </Container>
      </section>
    </article>
  );
}
