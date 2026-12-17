import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * HIZIR marka işareti — kullanıcının verdiği H görseli olduğu gibi
 * (siyah zemin, beyaz H, altın kıvrım). Kırpılmaz; `size` kenarlı kare
 * siyah alanın tam ortasına oranı korunarak (199:256) yerleşir.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-black", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src="/brand/hizir-mark.png"
        alt=""
        width={199}
        height={256}
        className="h-full w-auto object-contain"
        sizes={`${size}px`}
      />
    </span>
  );
}
