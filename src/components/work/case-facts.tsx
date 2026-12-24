import { useLocale, useTranslations } from "next-intl";
import { pick, type WorkEntry } from "@/content/work";
import { cn } from "@/lib/utils";

/**
 * Vaka künyesi: müşteri, sektör, yıl, tür, teknoloji ve (varsa) canlı bağlantı.
 * Kuru grotesk, tabular rakamlar; ayırıcı çizgi yalnızca burada (DESIGN.md).
 * Teknoloji listesi virgülle ayrılır — orta nokta zinciri yasak.
 */
export function CaseFacts({ work }: { work: WorkEntry }) {
  const locale = useLocale();
  const t = useTranslations("v4.work.case");
  const tw = useTranslations("v4.common.work");

  const items: { label: string; value: React.ReactNode; className: string }[] = [
    { label: t("client"), value: work.client, className: "md:col-span-3" },
    { label: t("sector"), value: pick(work.sector, locale), className: "md:col-span-3" },
    {
      label: t("year"),
      value: <span className="tabular">{work.year}</span>,
      className: "md:col-span-3",
    },
    { label: t("kind"), value: tw(`kind.${work.kind}`), className: "md:col-span-3" },
    {
      label: t("stack"),
      value: work.stack.join(", "),
      className: "col-span-2 md:col-span-6",
    },
  ];

  if (work.liveUrl) {
    items.push({
      label: t("live"),
      value: (
        <a
          href={work.liveUrl.href}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {pick(work.liveUrl.label, locale)}
          <span className="sr-only"> {t("opensInNewTab")}</span>
        </a>
      ),
      className: "col-span-2 md:col-span-6",
    });
  } else if (work.domain) {
    items.push({
      label: t("domain"),
      value: `${work.domain} (${tw("soon")})`,
      className: "col-span-2 md:col-span-6",
    });
  }

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 text-[15px] md:grid-cols-12">
      {items.map((item) => (
        <div key={item.label} className={cn("border-t border-rule pt-3", item.className)}>
          <dt className="text-graphite">{item.label}</dt>
          <dd className="mt-1 text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
