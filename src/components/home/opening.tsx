import { getTranslations } from "next-intl/server";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { OpeningLine } from "@/components/site/opening-line";
import { Button } from "@/components/site/button";
import { pick } from "@/content/work";
import { studioFacts } from "@/content/site";

/**
 * Açılış: büyük serif cümle (1-9), altında kısa açıklama + butonlar (1-6),
 * sağda künye (10-12). Kuruluş yılı bilinmediği için yazılmaz.
 */
export async function HomeOpening({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.opening" });
  const lines = t.raw("lines") as string[];

  return (
    <section className="pt-16 pb-14 md:pt-24 md:pb-20">
      <Container>
        <Grid className="gap-y-10 md:gap-y-14">
          <OpeningLine lines={lines} className="md:col-span-9" />

          <div className="md:col-span-6">
            <p className="max-w-[34rem] text-lede text-graphite">{t("lede")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/iletisim">{t("primaryCta")}</Button>
              <Button href="/calismalar" variant="secondary">
                {t("secondaryCta")}
              </Button>
            </div>
          </div>

          <dl
            aria-label={t("factsLabel")}
            className="self-end text-[15px] md:col-span-3 md:col-start-10"
          >
            <div className="border-t border-rule py-3">
              <dt className="text-graphite">{t("locationLabel")}</dt>
              <dd className="text-ink">{pick(studioFacts.city, locale)}</dd>
            </div>
            <div className="border-t border-rule py-3">
              <dt className="text-graphite">{t("statusLabel")}</dt>
              <dd className="flex items-center gap-2 text-ink">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 shrink-0 rounded-full bg-hizir"
                />
                {t("status")}
              </dd>
            </div>
          </dl>
        </Grid>
      </Container>
    </section>
  );
}
