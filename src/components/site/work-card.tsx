import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { pick, type WorkEntry } from "@/content/work";
import { cn } from "@/lib/utils";
import { WorkMedia } from "./work-media";

/**
 * İş kartı (v4.1, apple.com dersleri): her iş kendi renginde bir panelde durur
 * (Apple'daki ürün renkleri gibi) — sayfa zemini sade kalır, renk yalnızca panelin içinde.
 * Panel ve ekran yumuşak, nötr gölge taşır. Döngüsü olan işlerde kapak yerine sessiz
 * döngü oynar (önce kapak yüklenir). "Müşteri işi / Stüdyo çalışması" her kartta görünür.
 *
 * size="large": tam genişlik; varsa işlevsel ekran (feature) yanında durur.
 * tone="night": koyu bölüm içinde (metin renkleri açık).
 */
export function WorkCard({
  work,
  size = "default",
  tone = "light",
  priority = false,
  headingLevel = "h3",
  className,
}: {
  work: WorkEntry;
  size?: "large" | "default";
  tone?: "light" | "night";
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const locale = useLocale();
  const t = useTranslations("v4.common.work");
  const Heading = headingLevel;
  const title = pick(work.title, locale);
  const kind = t(`kind.${work.kind}`);
  const sector = pick(work.sector, locale);
  const night = tone === "night";
  const mainSizes =
    size === "large"
      ? "(min-width: 1440px) 960px, (min-width: 768px) 66vw, 100vw"
      : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw";

  return (
    <article className={cn("min-w-0", className)}>
      <Link href={`/calismalar/${work.slug}`} className="group block rounded-[20px] outline-offset-4">
        <WorkMedia
          work={work}
          locale={locale}
          sizes={mainSizes}
          showFeature={size === "large"}
          priority={priority}
          className="transition-transform duration-200 group-hover:-translate-y-0.5"
        />

        <div className={cn("mt-5 text-[15px]", size === "large" && "md:flex md:items-baseline md:justify-between md:gap-6")}>
          <Heading
            className={cn(
              "work-title font-semibold",
              size === "large" ? "text-xl" : "text-lg",
              night ? "text-night-ink" : "text-ink"
            )}
          >
            {work.client} — {title}
          </Heading>
          <div
            className={cn(
              "mt-1 flex flex-wrap gap-x-5 md:mt-0",
              size === "default" && "md:mt-1",
              night ? "text-night-graphite" : "text-graphite"
            )}
          >
            {work.domain ? (
              <p className={night ? "text-night-ink" : "text-ink"}>
                {work.domain}
                {work.liveUrl ? null : ` (${t("soon")})`}
              </p>
            ) : null}
            <p>{sector}</p>
            <p className="tabular">
              {work.year}, {kind}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
