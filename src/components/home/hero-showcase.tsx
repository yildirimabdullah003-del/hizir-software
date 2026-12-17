import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LoopVideo } from "@/components/site/loop-video";
import { getWork, pick, type WorkEntry } from "@/content/work";
import { cn } from "@/lib/utils";

/**
 * Açılış vitrini: açılış cümlesinin hemen altında gerçek işlerin ekranları
 * (Apple'ın ürün karoları gibi): ilk karo canlı müşteri işi (Varol bayi portalının
 * katalog ekranı), ardından iki stüdyo çalışması sessiz döngüyle.
 * Her karo kendi proje renginde paneldir; sayfa zemini sade kalır.
 * Döngülerden aynı anda yalnızca biri oynar (LoopVideo).
 */
export async function HeroShowcase({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "v4.common.work" });
  const lead = getWork("varol-bayi-portali");
  const side = ["nadide-sac-atolyesi", "we-parfum"]
    .map((slug) => getWork(slug))
    .filter((w): w is WorkEntry => Boolean(w));
  if (!lead) return null;

  // Katalog ekranı: ürünler, filtreler, stok — portalın en "çalışan" anı.
  const leadImage =
    lead.images.find((img) => img.src.endsWith("/desktop-3.webp")) ?? lead.cover;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      <Tile
        work={lead}
        kind={t(`kind.${lead.kind}`)}
        locale={locale}
        className="sm:col-span-2 lg:col-span-1"
      >
        <Image
          src={leadImage.src}
          alt={pick(leadImage.alt, locale)}
          fill
          priority
          sizes="(min-width: 1440px) 440px, (min-width: 1024px) 32vw, (min-width: 640px) 92vw, 92vw"
          className="object-cover object-left-top"
        />
      </Tile>

      {side.map((work, i) => (
        <Tile
          key={work.slug}
          work={work}
          kind={t(`kind.${work.kind}`)}
          locale={locale}
          // Telefonda açılış kısa kalsın: ikinci stüdyo karosu yalnızca sm ve üstünde.
          className={i > 0 ? "hidden sm:flex" : undefined}
        >
          {work.loop ? (
            <LoopVideo
              src={work.loop.src}
              poster={work.loop.poster}
              alt={pick(work.cover.alt, locale)}
              width={work.loop.width}
              height={work.loop.height}
              sizes="(min-width: 1440px) 440px, (min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw"
              className="absolute inset-0 !aspect-auto h-full w-full"
            />
          ) : (
            <Image
              src={work.cover.src}
              alt={pick(work.cover.alt, locale)}
              fill
              sizes="(min-width: 1440px) 440px, (min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw"
              className="object-cover"
            />
          )}
        </Tile>
      ))}
    </div>
  );
}

function Tile({
  work,
  kind,
  locale,
  className,
  children,
}: {
  work: WorkEntry;
  kind: string;
  locale: string;
  className?: string;
  children: React.ReactNode;
}) {
  const dark = work.accent.dark;
  return (
    <Link
      href={`/calismalar/${work.slug}`}
      className={cn(
        "group flex flex-col rounded-[20px] p-[clamp(12px,1.8vw,24px)] shadow-[var(--shadow-card)] outline-offset-4",
        className
      )}
      style={{ backgroundColor: work.accent.panel }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[8px] shadow-[var(--shadow-card)] transition-transform duration-200 group-hover:-translate-y-0.5",
          "aspect-[16/10]"
        )}
      >
        {children}
      </div>
      <p
        className={cn(
          "mt-3 flex flex-col gap-0.5 text-[14px] md:mt-4 md:text-[15px]",
          dark ? "text-night-graphite" : "text-graphite"
        )}
      >
        <span className={cn("font-semibold", dark ? "text-night-ink" : "text-ink")}>
          {work.client}
          <span className="font-normal"> — {pick(work.title, locale)}</span>
        </span>
        <span>{kind}</span>
      </p>
    </Link>
  );
}
