import { getTranslations } from "next-intl/server";
import { Check, ClipboardList, FileText, Layers, Wrench } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/site/button";
import { Container } from "@/components/site/container";
import { PhotoFrame } from "@/components/site/photo-frame";
import { ProcessTrack } from "@/components/site/process-track";
import { SectionHeader } from "@/components/site/section-header";
import { pick } from "@/content/work";
import { direction, pricingPrinciples, serviceAreas, type ServiceArea } from "@/content/site";
import { photos, type SitePhoto } from "@/content/site/photos";

/**
 * Ana sayfanın proje ekranı dışındaki bölümleri (v4.1). Proje ekranları yalnızca
 * açılış vitrininde ve İşler bölümünde; burada her bölüm kendi, tekrar etmeyen
 * gerçek fotoğrafını taşır (Unsplash, kaynaklar src/content/site/photos.ts).
 * Ritim: taş, beyaz, taş, beyaz (palet), taş (yön), beyaz (iletişim), koyu footer.
 */

/** Bölüm girişindeki kısa serif cümle (kolon 4-12 içinde). */
function SectionIntro({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-[22ch] font-display text-title text-ink md:max-w-[28ch]">
      {children}
    </p>
  );
}

const AREA_PHOTOS: Record<ServiceArea["id"], SitePhoto> = {
  web: photos.serviceWeb,
  portals: photos.servicePortals,
  operations: photos.serviceOperations,
};

/** Ne yapıyoruz: 3 alan, her biri kendi fotoğrafıyla ve teslim listesiyle. */
export async function HomeServices({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.services" });

  return (
    <SectionHeader id="ne-yapiyoruz" title={t("title")} tone="stone">
      <SectionIntro>{t("intro")}</SectionIntro>
      <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {serviceAreas.map((area) => (
          <li
            key={area.id}
            className="flex flex-col overflow-hidden rounded-[20px] bg-paper shadow-[var(--shadow-card)]"
          >
            <PhotoFrame
              photo={AREA_PHOTOS[area.id]}
              locale={locale}
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 70vw, 92vw"
              className="rounded-none shadow-none"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold text-ink">{pick(area.title, locale)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite">
                {pick(area.description, locale)}
              </p>
              <ul className="mt-5 space-y-2 border-t border-rule pt-5 text-[15px] text-ink">
                {area.deliverables.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <Check aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-graphite" />
                    {pick(item, locale)}
                  </li>
                ))}
              </ul>
            </div>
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

/** Nasıl çalışıyoruz: geniş bir masa fotoğrafı, altında 4 adımlık numaralı iz. */
export async function HomeProcess({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.process" });

  return (
    <SectionHeader id="nasil-calisiyoruz" title={t("title")}>
      <SectionIntro>{t("intro")}</SectionIntro>
      <PhotoFrame
        photo={photos.processSketch}
        locale={locale}
        sizes="(min-width: 1440px) 990px, (min-width: 768px) 72vw, 92vw"
        ratio="aspect-[16/9] md:aspect-[21/8]"
        position="object-[50%_60%]"
        className="mt-12"
      />
      <div className="mt-10">
        <ProcessTrack locale={locale} />
      </div>
    </SectionHeader>
  );
}

const PRICING_ICONS = [ClipboardList, FileText, Layers, Wrench];

/** Nasıl fiyatlıyoruz: solda uzun fotoğraf, sağda ilke kartları. Rakam ve paket tablosu yok. */
export async function HomePricing({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.pricing" });

  return (
    <SectionHeader id="fiyatlandirma" title={t("title")} tone="stone">
      <SectionIntro>{t("intro")}</SectionIntro>
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <PhotoFrame
          photo={photos.pricingPapers}
          locale={locale}
          sizes="(min-width: 1024px) 320px, 92vw"
          ratio="aspect-[16/10] lg:aspect-auto lg:h-full"
          position="object-left"
        />
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-2">
          {pricingPrinciples.map((item, i) => {
            const Icon = PRICING_ICONS[i % PRICING_ICONS.length];
            return (
              <li key={i} className="rounded-[20px] bg-paper p-7 shadow-[var(--shadow-card)]">
                <span className="flex size-11 items-center justify-center rounded-full bg-stone text-ink">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{pick(item.title, locale)}</h3>
                <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-graphite">
                  {pick(item.description, locale)}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </SectionHeader>
  );
}

/**
 * Size özel tasarım: sade bir rafta farklı renklerde vazolar ve tek bir soru.
 * Sitenin "renk içerikten gelir" ilkesinin davetiyesi; tam genişlik, iki kolon.
 */
export async function HomePalette({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.palette" });

  return (
    <section aria-labelledby="palet-baslik" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <PhotoFrame
            photo={photos.paletteVases}
            locale={locale}
            sizes="(min-width: 1440px) 760px, (min-width: 1024px) 55vw, 92vw"
            ratio="aspect-[4/3]"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-base font-semibold text-ink">{t("eyebrow")}</p>
            <h2 id="palet-baslik" className="mt-4 font-display text-title text-balance text-ink">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-[40ch] text-body text-graphite">{t("body")}</p>
            <div className="mt-8">
              <Button href="/iletisim">{t("cta")}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Yön: bugün ve uzun vade — abartısız; yanında sakin bir ufuk. */
export async function HomeDirection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.direction" });

  return (
    <SectionHeader id="yon" title={t("title")} tone="stone">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="max-w-[30ch] font-display text-title text-ink">
            {pick(direction.today, locale)}
          </p>
          <p className="mt-6 max-w-[40rem] text-body text-graphite">
            {pick(direction.longTerm, locale)}
          </p>
        </div>
        <PhotoFrame
          photo={photos.directionHorizon}
          locale={locale}
          sizes="(min-width: 1024px) 480px, 92vw"
          ratio="aspect-[4/3]"
        />
      </div>
    </SectionHeader>
  );
}
