import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/site/section-header";
import { pick } from "@/content/work";
import { direction, pricingPrinciples, processSteps, serviceAreas } from "@/content/site";

/** Bölüm girişindeki kısa serif cümle (kolon 4-12 içinde). */
function SectionIntro({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-[22ch] font-display text-title text-ink md:max-w-[28ch]">
      {children}
    </p>
  );
}

/** Ne yapıyoruz: 3 alan, başlık + açıklama; ayrıntı /hizmetler'de. */
export async function HomeServices({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.services" });

  return (
    <SectionHeader id="ne-yapiyoruz" title={t("title")}>
      <SectionIntro>{t("intro")}</SectionIntro>
      <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
        {serviceAreas.map((area) => (
          <li key={area.id}>
            <h3 className="text-lg font-medium text-ink">{pick(area.title, locale)}</h3>
            <p className="mt-2 text-body text-graphite">{pick(area.description, locale)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-12">
        <Link href="/hizmetler" className="link text-lg text-ink">
          {t("more")}
        </Link>
      </p>
    </SectionHeader>
  );
}

/** Nasıl çalışıyoruz: 4 adım. Sitede numara yalnızca burada kullanılır. */
export async function HomeProcess({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.process" });

  return (
    <SectionHeader id="nasil-calisiyoruz" title={t("title")}>
      <SectionIntro>{t("intro")}</SectionIntro>
      <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {processSteps.map((step, i) => (
          <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-x-2">
            <span aria-hidden="true" className="tabular text-lg text-graphite">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-medium text-ink">{pick(step.title, locale)}</h3>
              <p className="mt-2 max-w-[34rem] text-body text-graphite">
                {pick(step.description, locale)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </SectionHeader>
  );
}

/** Nasıl fiyatlıyoruz: ilkeler. Rakam ve paket tablosu yok. */
export async function HomePricing({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.pricing" });

  return (
    <SectionHeader id="fiyatlandirma" title={t("title")}>
      <SectionIntro>{t("intro")}</SectionIntro>
      <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {pricingPrinciples.map((item, i) => (
          <li key={i}>
            <h3 className="text-lg font-medium text-ink">{pick(item.title, locale)}</h3>
            <p className="mt-2 max-w-[34rem] text-body text-graphite">
              {pick(item.description, locale)}
            </p>
          </li>
        ))}
      </ul>
    </SectionHeader>
  );
}

/** Yön: bugün ve uzun vade — abartısız. */
export async function HomeDirection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.direction" });

  return (
    <SectionHeader id="yon" title={t("title")}>
      <p className="max-w-[30ch] font-display text-title text-ink">
        {pick(direction.today, locale)}
      </p>
      <p className="mt-6 max-w-[40rem] text-body text-graphite">
        {pick(direction.longTerm, locale)}
      </p>
    </SectionHeader>
  );
}
