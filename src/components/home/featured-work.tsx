import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/site/button";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { WorkCard } from "@/components/site/work-card";
import { pick } from "@/content/work";
import { getFeaturedWork } from "@/lib/work";

/**
 * İşler (v4.1): öne çıkan müşteri işi (Varol bayi portalı) sayfanın TEK koyu
 * bölümünde, canlı gerçek iş olarak; ardından diğer işler beyaz zeminde.
 */
export async function HomeFeaturedWork({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.work" });
  const tw = await getTranslations({ locale, namespace: "v4.work.case" });
  const [lead, ...rest] = await getFeaturedWork();

  return (
    <>
      {lead ? (
        <section id="isler" aria-labelledby="isler-baslik" className="tone-night py-20 md:py-28">
          <Container>
            <Grid className="gap-y-6">
              <div className="md:col-span-3">
                <h2 id="isler-baslik" className="text-base font-semibold text-night-ink">
                  {t("title")}
                </h2>
                {lead.slug === "varol-bayi-portali" ? (
                  <p className="mt-3 flex items-center gap-2 text-[15px] text-night-graphite">
                    <span aria-hidden="true" className="size-2 rounded-full bg-night-accent" />
                    {t("live")}
                  </p>
                ) : null}
              </div>
              <div className="md:col-span-9">
                <p className="max-w-[30ch] font-display text-title text-night-ink">
                  {pick(lead.summary, locale)}
                </p>
              </div>
            </Grid>

            <WorkCard work={lead} size="large" tone="night" priority className="mt-12" />

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`/calismalar/${lead.slug}`} variant="night">
                {t("viewCase")}
              </Button>
              {lead.liveUrl ? (
                <Button href={lead.liveUrl.href} variant="night-secondary" external>
                  {pick(lead.liveUrl.label, locale)}
                  <span className="sr-only"> {tw("opensInNewTab")}</span>
                </Button>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      {rest.length > 0 ? (
        <section aria-label={t("moreLabel")} className="bg-paper py-20 md:py-28">
          <Container>
            <Grid className="gap-y-16">
              {rest.map((work) => (
                // Üç iş tek satırda 3 kolon; aksi halde ikişerli (satırda tek kart kalmasın).
                <WorkCard
                  key={work.slug}
                  work={work}
                  className={rest.length % 3 === 0 ? "md:col-span-4" : "md:col-span-6"}
                />
              ))}
            </Grid>

            <p className="mt-14">
              <Link href="/calismalar" className="link text-lg text-ink">
                {t("all")}
              </Link>
            </p>
          </Container>
        </section>
      ) : null}
    </>
  );
}
