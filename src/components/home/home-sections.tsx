import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/site/section-header";
import Image from "next/image";
import {
  Check,
  ClipboardList,
  FileText,
  Layers,
  MonitorSmartphone,
  QrCode,
  Receipt,
  Wrench,
} from "lucide-react";
import { ProcessTrack } from "@/components/site/process-track";
import { getWork, pick, type WorkEntry } from "@/content/work";
import { direction, pricingPrinciples, serviceAreas } from "@/content/site";

/** Bölüm girişindeki kısa serif cümle (kolon 4-12 içinde). */
function SectionIntro({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-[22ch] font-display text-title text-ink md:max-w-[28ch]">
      {children}
    </p>
  );
}

/** Ne yapıyoruz: 3 alan, her biri kendi işinin ekranıyla (yoksa sade ikonlu panel). */
export async function HomeServices({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.services" });

  return (
    <SectionHeader id="ne-yapiyoruz" title={t("title")} tone="stone">
      <SectionIntro>{t("intro")}</SectionIntro>
      <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {serviceAreas.map((area) => {
          const work = area.work.length > 0 ? getWork(area.work[area.id === "web" ? 1 : 0]) : undefined;
          return (
            <li
              key={area.id}
              className="flex flex-col overflow-hidden rounded-[20px] bg-paper shadow-[var(--shadow-card)]"
            >
              <AreaMedia work={work} />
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
          );
        })}
      </ul>
      <p className="mt-12">
        <Link href="/hizmetler" className="link text-lg text-ink">
          {t("more")}
        </Link>
      </p>
    </SectionHeader>
  );
}

/** Alan kartının üstü: örnek işin kapağı kendi renginde panelde; işi olmayan alanda ikon paneli. */
function AreaMedia({ work }: { work?: WorkEntry }) {
  if (!work) {
    return (
      <div aria-hidden="true" className="flex aspect-[16/10] items-center justify-center gap-6 bg-stone text-graphite">
        <QrCode className="size-10" strokeWidth={1.25} />
        <MonitorSmartphone className="size-12" strokeWidth={1.25} />
        <Receipt className="size-10" strokeWidth={1.25} />
      </div>
    );
  }
  return (
    <div className="aspect-[16/10] p-5" style={{ backgroundColor: work.accent.panel }}>
      <div className="relative h-full overflow-hidden rounded-[8px] shadow-[var(--shadow-card)]">
        <Image
          src={work.cover.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 30vw, 90vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Nasıl çalışıyoruz: 4 adım, numaralı iz. */
export async function HomeProcess({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.process" });

  return (
    <SectionHeader id="nasil-calisiyoruz" title={t("title")}>
      <SectionIntro>{t("intro")}</SectionIntro>
      <div className="mt-12">
        <ProcessTrack locale={locale} />
      </div>
    </SectionHeader>
  );
}

const PRICING_ICONS = [ClipboardList, FileText, Layers, Wrench];

/** Nasıl fiyatlıyoruz: ilkeler, beyaz kartlarda. Rakam ve paket tablosu yok. */
export async function HomePricing({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.home.pricing" });

  return (
    <SectionHeader id="fiyatlandirma" title={t("title")} tone="stone">
      <SectionIntro>{t("intro")}</SectionIntro>
      <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {pricingPrinciples.map((item, i) => {
          const Icon = PRICING_ICONS[i % PRICING_ICONS.length];
          return (
            <li
              key={i}
              className="rounded-[20px] bg-paper p-7 shadow-[var(--shadow-card)]"
            >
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
