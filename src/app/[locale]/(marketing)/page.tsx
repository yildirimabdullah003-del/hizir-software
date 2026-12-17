import { useTranslations } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServicesGrid, type ServiceItem } from "@/components/sections/services-grid";
import { PricingGrid } from "@/components/sections/pricing-grid";
import { ShowcaseGallery, type ShowcaseItem } from "@/components/sections/showcase-gallery";
import { Faq, type FaqItem } from "@/components/sections/faq";
import { ProcessSteps, type ProcessStep } from "@/components/sections/process-steps";
import { CtaSection } from "@/components/sections/cta-section";
import { getSiteContact } from "@/lib/site-contact";
import { getStoredPricing } from "@/features/admin/pricing/data";
import type { PricingContent } from "@/features/admin/pricing/schema";
import { getStoredShowcase } from "@/features/admin/showcase/data";
import { getStoredHome } from "@/features/admin/home/data";
import type { HomeContent } from "@/features/admin/home/schema";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Statik üretim için dili bildir (setRequestLocale, hook'lardan önce çağrılmalı).
  setRequestLocale(locale);

  // Fiyatlandırma + vitrin: panelde kaydedilmişse DB'den, yoksa koddaki
  // (messages) içerik.
  const [storedPricing, storedShowcase, storedHome, messages, contact] =
    await Promise.all([
      getStoredPricing(locale),
      getStoredShowcase(locale),
      getStoredHome(locale),
      getMessages({ locale }),
      getSiteContact(),
    ]);
  const home = messages.home as Record<string, unknown>;
  const messagesProcess = messages.process as Record<string, unknown>;
  const pricing = storedPricing ?? (home.pricing as PricingContent);
  const showcaseItems =
    storedShowcase?.items ??
    ((home.works as Record<string, unknown>).items as ShowcaseItem[]);

  // Ana sayfa editoryal içeriği: panelde kaydedilmişse DB'den (blok blok),
  // yoksa koddaki (messages) içerik — regresyon yok.
  const heroContent = storedHome?.hero ?? (home.hero as HomeContent["hero"]);
  const processContent =
    storedHome?.process ??
    ({
      eyebrow: messagesProcess.eyebrow,
      title: messagesProcess.title,
      subtitle: messagesProcess.subtitle,
      steps: messagesProcess.steps,
    } as HomeContent["process"]);
  const faqContent =
    storedHome?.faq ?? (home.faq as HomeContent["faq"]);
  const ctaContent = storedHome?.cta ?? (home.cta as HomeContent["cta"]);

  return (
    <>
      {/* v4 Faz 1: geçici sade akış — Faz 3'te baştan yazılacak. */}
      <Hero content={heroContent} />
      <Works items={showcaseItems} />
      <ServicesPreview />
      <Process content={processContent} />
      <Pricing content={pricing} whatsappNumber={contact.whatsappNumber} />
      <HomeFaq content={faqContent} />
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <CtaSection
            title={ctaContent.title}
            subtitle={ctaContent.subtitle}
            primaryCta={ctaContent.primaryCta}
          />
        </div>
      </section>
    </>
  );
}

function Pricing({
  content,
  whatsappNumber,
}: {
  content: PricingContent;
  whatsappNumber: string;
}) {
  return (
    <section id="fiyatlandirma" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          className="mb-6"
        />
        {/* Kampanya bandı — kampanya metni boşsa gösterilmez. Panelden
            (Admin > Fiyatlandırma) düzenlenir. */}
        {content.campaign ? (
          <p className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
              {content.campaign}
            </span>
          </p>
        ) : (
          <div className="mb-12" />
        )}
        <PricingGrid
          products={content.products}
          whatsappNumber={whatsappNumber}
          whatsappCtaLabel={content.whatsappCta}
          whatsappMessage={content.whatsappMessage}
          popularLabel={content.popularBadge}
          setupNote={content.setupNote}
          discountBadge={content.discountBadge}
          annualLabel={content.annualLabel}
          setupLabel={content.setupLabel}
          setupSuffix={content.setupSuffix}
        />
        <p className="mt-8 text-center text-sm text-muted-foreground">
          {content.note}
        </p>
      </div>
    </section>
  );
}

function Works({ items }: { items: ShowcaseItem[] }) {
  const t = useTranslations("home.works");

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-12"
        />
        <ShowcaseGallery items={items} demoBadge={t("demoBadge")} />
        <div className="mt-12 text-center">
          <ButtonLink href="/calismalar" variant="outline">
            {t("cta")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function HomeFaq({ content }: { content: HomeContent["faq"] }) {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          className="mb-12"
        />
        <Faq items={content.items as FaqItem[]} />
      </div>
    </section>
  );
}

function ServicesPreview() {
  const t = useTranslations("home.services");
  const servicesT = useTranslations("services");
  const items = servicesT.raw("items") as ServiceItem[];

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-12"
        />
        <ServicesGrid
          items={items.slice(0, 3)}
          showBullets={false}
          viewDetailsLabel={servicesT("viewDetails")}
        />
        <div className="mt-10 text-center">
          <ButtonLink href="/hizmetler" variant="outline">
            {t("cta")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function Process({ content }: { content: HomeContent["process"] }) {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          className="mb-16"
        />
        <ProcessSteps steps={content.steps as ProcessStep[]} />
      </div>
    </section>
  );
}
