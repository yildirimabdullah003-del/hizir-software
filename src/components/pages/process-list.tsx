import { useLocale, useTranslations } from "next-intl";
import { SectionHeader, type SectionTone } from "@/components/site/section-header";
import { ProcessTrack } from "@/components/site/process-track";

/**
 * "Nasıl çalışıyoruz" — gerçek çalışma sırası (4 adım). Numara yalnızca
 * süreç adımlarında kullanılır (DESIGN.md ilke 3).
 */
export function ProcessList({ id = "surec", tone }: { id?: string; tone?: SectionTone }) {
  const locale = useLocale();
  const t = useTranslations("v4.pages.shared.process");

  return (
    <SectionHeader id={id} title={t("title")} tone={tone}>
      <ProcessTrack locale={locale} cardClassName={tone === "stone" ? "bg-paper shadow-[var(--shadow-card)]" : "bg-stone"} />
    </SectionHeader>
  );
}
