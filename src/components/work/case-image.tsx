import Image from "next/image";
import { pick, type WorkImage } from "@/content/work";
import { cn } from "@/lib/utils";

/**
 * Vaka görseli (v4.1): yumuşak köşe ve tek nötr gölge; çerçeve zemini stone.
 * Görsel kendi en-boy oranıyla çizilir (width/height vaka dosyasından).
 */
export function CaseImage({
  image,
  locale,
  sizes,
  priority = false,
  className,
}: {
  image: WorkImage;
  locale: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[10px] bg-stone shadow-[var(--shadow-card)]", className)}>
      <Image
        src={image.src}
        alt={pick(image.alt, locale)}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Tam genişlik (kolon 1-12) masaüstü görselinin `sizes` değeri. */
export const FULL_WIDTH_SIZES =
  "(min-width: 1440px) 1328px, calc(100vw - 2 * clamp(20px, 4vw, 56px))";

/** Yan yana dar mobil ekranların `sizes` değeri (md'de 3/12 kolon). */
export const MOBILE_SCREEN_SIZES = "(min-width: 768px) 25vw, 50vw";
