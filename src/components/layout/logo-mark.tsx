import Image from "next/image";

/**
 * HIZIR marka logosu — kullanıcının verdiği logo görseli olduğu gibi
 * (siyah zemin, beyaz H, altın kıvrım, HIZIR SOFTWARE yazısı). Kırpılmaz,
 * arka planı değiştirilmez. `size` ile kare olarak boyutlanır.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/hizir-logo.png"
      alt=""
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    />
  );
}
