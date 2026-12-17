import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { pick, type WorkEntry } from "@/content/work";
import { cn } from "@/lib/utils";

/**
 * İş kartı — kart kutusu değil: görsel + altında künye satırı.
 * "Müşteri işi / Stüdyo çalışması" etiketi her kartta görünür (dürüstlük ilkesi).
 * Üzerine gelince yalnızca başlığın alt çizgisi yeşile döner (globals.css .work-title).
 *
 * size="large": tam genişlik görsel; künye 1-6 ad, 7-9 sektör, 10-12 yıl/tür.
 * size="default": yarım kolon için; künye iki satır.
 */
export function WorkCard({
  work,
  size = "default",
  priority = false,
  headingLevel = "h3",
  className,
}: {
  work: WorkEntry;
  size?: "large" | "default";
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

  return (
    <article className={cn("min-w-0", className)}>
      <Link href={`/calismalar/${work.slug}`} className="group block outline-offset-4">
        <div className="relative aspect-[16/10] overflow-hidden bg-stone">
          <Image
            src={work.cover.src}
            alt={pick(work.cover.alt, locale)}
            fill
            priority={priority}
            sizes={
              size === "large"
                ? "(min-width: 1440px) 1328px, calc(100vw - 2 * clamp(20px, 4vw, 56px))"
                : "(min-width: 768px) 50vw, 100vw"
            }
            className="object-cover"
          />
        </div>

        {size === "large" ? (
          <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 border-t border-rule pt-3 text-[15px] md:grid-cols-12">
            <div className="md:col-span-6">
              <Heading className="work-title text-lg font-medium text-ink">
                {work.client} — {title}
              </Heading>
            </div>
            <p className="text-graphite md:col-span-3">{sector}</p>
            <p className="tabular text-graphite md:col-span-3">
              {work.year}, {kind}
            </p>
          </div>
        ) : (
          <div className="mt-4 border-t border-rule pt-3 text-[15px]">
            <Heading className="work-title text-lg font-medium text-ink">
              {work.client} — {title}
            </Heading>
            <div className="mt-1 flex flex-wrap justify-between gap-x-6 text-graphite">
              <p>{sector}</p>
              <p className="tabular">
                {work.year}, {kind}
              </p>
            </div>
          </div>
        )}
      </Link>
    </article>
  );
}
