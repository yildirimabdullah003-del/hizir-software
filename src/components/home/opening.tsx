import { getTranslations } from "next-intl/server";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { OpeningLine } from "@/components/site/opening-line";
import { Button } from "@/components/site/button";
import { HeroShowcase } from "./hero-showcase";

/**
 * Açılış: büyük serif cümle (1-8), sağında kısa açıklama + butonlar + durum (9-12);
 * ardından gerçek işlerin ekranlarından vitrin (HeroShowcase).
 * Kuruluş yılı bilinmediği için yazılmaz. Vurgu yeşili ekranda yalnızca iki
 * yerde: başlıktaki ve açılıştaki ana eylem; durum noktası nötr.
 */
export async function HomeOpening({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.opening" });
  const lines = t.raw("lines") as string[];

  return (
    <section className="pt-12 pb-16 md:pt-16 md:pb-24">
      <Container>
        <Grid className="gap-y-8 lg:items-end">
          <OpeningLine lines={lines} className="lg:col-span-8" />

          <div className="lg:col-span-4">
            <p className="max-w-[34rem] text-lede text-graphite">{t("lede")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/iletisim">{t("primaryCta")}</Button>
              <Button href="/calismalar" variant="secondary">
                {t("secondaryCta")}
              </Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[15px] text-graphite">
              <span aria-hidden="true" className="inline-block size-2 shrink-0 rounded-full bg-ink" />
              {t("status")}
            </p>
          </div>
        </Grid>

        <div className="mt-12 md:mt-16">
          <HeroShowcase locale={locale} />
        </div>
      </Container>
    </section>
  );
}
