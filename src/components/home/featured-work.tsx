import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { WorkCard } from "@/components/site/work-card";
import { getFeaturedWork } from "@/content/work";

/**
 * İşler: ilk iş (Varol bayi portalı) tam genişlik, kalanlar iki kolonlu ızgara.
 * Başlık satırı SectionHeader asimetrisini izler; görseller ise 1-12 yayılır.
 */
export async function HomeFeaturedWork({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.work" });
  const [lead, ...rest] = getFeaturedWork();

  return (
    <section id="isler" aria-labelledby="isler-baslik" className="pb-20 md:pb-28">
      <Container>
        <Grid className="gap-y-4">
          <h2 id="isler-baslik" className="text-base font-medium text-ink md:col-span-3">
            {t("title")}
          </h2>
          <p className="text-graphite md:col-span-6">{t("intro")}</p>
        </Grid>

        {lead ? <WorkCard work={lead} size="large" priority className="mt-8" /> : null}

        {rest.length > 0 ? (
          <Grid className="mt-16 gap-y-16">
            {rest.map((work) => (
              // Üç iş tek satırda 3 kolon; aksi halde ikişerli (satırda tek kart kalmasın).
              <WorkCard
                key={work.slug}
                work={work}
                className={rest.length % 3 === 0 ? "md:col-span-4" : "md:col-span-6"}
              />
            ))}
          </Grid>
        ) : null}

        <p className="mt-14">
          <Link href="/calismalar" className="link text-lg text-ink">
            {t("all")}
          </Link>
        </p>
      </Container>
    </section>
  );
}
