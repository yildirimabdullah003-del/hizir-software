import { ButtonLink } from "@/components/ui/button-link";
import type { HeroContent } from "@/features/admin/home/schema";

/**
 * Ana sayfa Hero'su — geçici sade sürüm (v4 Faz 1).
 * Başlık + alt başlık + butonlar. Faz 3'te yeniden yazılacak;
 * `HeroContent` prop sözleşmesi (admin `home.hero`) korunur.
 */
export function Hero({ content }: { content: HeroContent }) {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-28 lg:pb-32">
        <div className="max-w-3xl">
          <p className="mb-6 text-sm text-muted-foreground">{content.eyebrow}</p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {content.title}
          </h1>
          <p className="mt-6 max-w-lg text-balance text-base text-muted-foreground sm:text-lg">
            {content.subtitle}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/iletisim" size="lg">
              {content.primaryCta}
            </ButtonLink>
            <ButtonLink href="#fiyatlandirma" size="lg" variant="outline">
              {content.secondaryCta}
            </ButtonLink>
          </div>
          {content.caption ? (
            <p className="mt-6 text-xs text-muted-foreground">{content.caption}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
