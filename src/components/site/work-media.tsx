import Image from "next/image";
import { pick, type WorkEntry } from "@/content/work";
import { cn } from "@/lib/utils";
import { LoopVideo } from "./loop-video";

/**
 * Bir işin "en güçlü anı": projenin kendi renginde panel (Apple'daki ürün renkleri gibi),
 * içinde sessiz döngü (yoksa kapak) ve istenirse yanında işlevsel bir ekran.
 * Renk yalnızca panelin içinde kalır; panel ve ekranlar tek yumuşak nötr gölge taşır.
 * İş kartı ve vaka sayfası girişi bunu paylaşır.
 */
export function WorkMedia({
  work,
  locale,
  sizes,
  showFeature = false,
  priority = false,
  className,
}: {
  work: WorkEntry;
  locale: string;
  sizes: string;
  showFeature?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const coverAlt = pick(work.cover.alt, locale);
  const feature = showFeature ? work.feature : undefined;

  return (
    <div
      className={cn("rounded-[20px] p-[clamp(14px,2.4vw,36px)] shadow-[var(--shadow-card)]", className)}
      style={{ backgroundColor: work.accent.panel }}
    >
      <div className={cn(feature ? "flex items-end gap-[clamp(12px,2vw,28px)]" : "block")}>
        <div className="min-w-0 flex-1 overflow-hidden rounded-[10px] shadow-[var(--shadow-card)]">
          {work.loop ? (
            <LoopVideo
              src={work.loop.src}
              poster={work.loop.poster}
              alt={coverAlt}
              width={work.loop.width}
              height={work.loop.height}
              sizes={sizes}
              priority={priority}
            />
          ) : (
            <div className="relative" style={{ aspectRatio: `${work.cover.width} / ${work.cover.height}` }}>
              <Image
                src={work.cover.src}
                alt={coverAlt}
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover"
              />
            </div>
          )}
        </div>
        {feature ? (
          <div
            className={cn(
              "hidden shrink-0 overflow-hidden rounded-[10px] shadow-[var(--shadow-card)] md:block",
              feature.device === "mobile" ? "w-[22%]" : "w-[34%]"
            )}
          >
            <Image
              src={feature.src}
              alt={pick(feature.alt, locale)}
              width={feature.width}
              height={feature.height}
              sizes="(min-width: 1440px) 440px, 30vw"
              className="h-auto w-full"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
