import { useTranslations } from "next-intl";
import { Button } from "@/components/site/button";
import { SectionHeader, type SectionTone } from "@/components/site/section-header";

/** Sayfa sonu iletişim daveti (hizmetler, stüdyo). */
export function ContactInvite({ id = "iletisim", tone = "stone" }: { id?: string; tone?: SectionTone }) {
  const t = useTranslations("v4.pages.shared.contactInvite");

  return (
    <SectionHeader id={id} title={t("title")} tone={tone}>
      <p className="max-w-[24ch] font-display text-title text-ink">
        {t("heading")}
      </p>
      <p className="mt-6 max-w-[60ch] text-body text-graphite">{t("body")}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/iletisim">{t("primary")}</Button>
        <Button href="/calismalar" variant="secondary">
          {t("secondary")}
        </Button>
      </div>
    </SectionHeader>
  );
}
