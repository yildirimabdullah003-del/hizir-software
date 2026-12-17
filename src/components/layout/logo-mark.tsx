import Image from "next/image";

/**
 * HIZIR marka işareti — kullanıcının verdiği H görseli olduğu gibi
 * (siyah zemin, beyaz H, altın kıvrım). Kırpılmaz, arka planı değiştirilmez.
 * `size` yüksekliği belirler; genişlik görselin oranından (199:256) gelir.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/hizir-mark.png"
      alt=""
      width={Math.round((size * 199) / 256)}
      height={size}
      className={className}
      aria-hidden="true"
    />
  );
}
