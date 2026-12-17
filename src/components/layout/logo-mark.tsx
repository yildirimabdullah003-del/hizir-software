import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * HIZIR marka işareti — kullanıcının verdiği H görselinden, H tam ortada
 * kalacak şekilde yakınlaştırılmış kare kesit (siyah zemin, beyaz H,
 * altın kıvrım). `size` kenarlı, köşeleri yuvarlak kare.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 overflow-hidden rounded-[7px] bg-black", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image src="/brand/hizir-h-square.png" alt="" width={size} height={size} className="h-full w-full" />
    </span>
  );
}
