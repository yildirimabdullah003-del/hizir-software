import { getLocale, getTranslations } from "next-intl/server";
import { SectionHeader, type SectionTone } from "@/components/site/section-header";
import { WorkCard } from "@/components/site/work-card";
import type { ServiceArea } from "@/content/site";
import { pick, type WorkEntry } from "@/content/work";
import { getWork } from "@/lib/work";

/**
 * /hizmetler'de tek bir alan: solda alan adı, sağda açıklama, teslim edilenler
 * ve (yayınlanmış olanlar varsa) bu alandaki işler.
 */
export async function ServiceAreaSection({ area, tone }: { area: ServiceArea; tone?: SectionTone }) {
  const locale = await getLocale();
  const t = await getTranslations("v4.pages.services");
  // Yayında olmayan veya panelden gizlenen işler getWork'ten dönmez.
  const work = (await Promise.all(area.work.map((slug) => getWork(slug)))).filter(
    (w): w is WorkEntry => Boolean(w)
  );
  const workLabelId = `${area.id}-isler`;

  return (
    <SectionHeader id={area.id} title={pick(area.title, locale)} tone={tone}>
      <p className="max-w-[40ch] font-display text-title text-ink">
        {pick(area.description, locale)}
      </p>

      <div className="mt-12">
        <h3 className="text-base font-semibold text-ink">{t("deliverablesTitle")}</h3>
        <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-body text-graphite sm:grid-cols-2">
          {area.deliverables.map((item, i) => (
            <li key={i}>{pick(item, locale)}</li>
          ))}
        </ul>
      </div>

      {work.length > 0 ? (
        <div className="mt-14">
          <p id={workLabelId} className="text-base font-semibold text-ink">
            {t("workTitle")}
          </p>
          <ul
            aria-labelledby={workLabelId}
            className="mt-5 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2"
          >
            {work.map((w) => (
              <li key={w.slug}>
                <WorkCard work={w} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </SectionHeader>
  );
}
