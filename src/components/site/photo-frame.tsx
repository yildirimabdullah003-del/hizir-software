import Image from "next/image";
import { pick } from "@/content/work";
import type { SitePhoto } from "@/content/site/photos";
import { cn } from "@/lib/utils";

/**
 * Bölüm fotoğrafı (Unsplash, kaynak src/content/site/photos.ts): yumuşak köşe,
 * tek nötr gölge, verilen oranda kırpılır. Fotoğraflar proje ekranı DEĞİLDİR;
 * yalnızca bölümün havasını taşır.
 */
export function PhotoFrame({
  photo,
  locale,
  sizes,
  ratio = "aspect-[16/10]",
  priority = false,
  position = "object-center",
  className,
}: {
  photo: SitePhoto;
  locale: string;
  sizes: string;
  /** Tailwind aspect sınıfı; "h-full" verilirse kapsayıcının yüksekliğini doldurur. */
  ratio?: string;
  priority?: boolean;
  position?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] bg-stone shadow-[var(--shadow-card)]",
        ratio,
        className
      )}
    >
      <Image
        src={photo.src}
        alt={pick(photo.alt, locale)}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", position)}
      />
    </div>
  );
}
