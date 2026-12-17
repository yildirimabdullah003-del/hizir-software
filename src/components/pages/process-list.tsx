import { useLocale, useTranslations } from "next-intl";
import { SectionHeader } from "@/components/site/section-header";
import { processSteps } from "@/content/site";
import { pick } from "@/content/work";

/**
 * "Nasıl çalışıyoruz" — gerçek çalışma sırası (4 adım). Numara yalnızca
 * süreç adımlarında kullanılır (DESIGN.md ilke 3).
 */
export function ProcessList({ id = "surec" }: { id?: string }) {
  const locale = useLocale();
  const t = useTranslations("v4.pages.shared.process");

  return (
    <SectionHeader id={id} title={t("title")}>
      <ol className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
        {processSteps.map((step, i) => (
          <li key={i} className="max-w-[44ch]">
            <p className="tabular text-base text-graphite">{i + 1}</p>
            <h3 className="mt-2 text-lg font-medium text-ink">
              {pick(step.title, locale)}
            </h3>
            <p className="mt-2 text-body text-graphite">
              {pick(step.description, locale)}
            </p>
          </li>
        ))}
      </ol>
    </SectionHeader>
  );
}
