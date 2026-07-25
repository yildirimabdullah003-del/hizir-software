/**
 * HIZIR marka rozeti — premium siyah tonlu monogram. Siyah/koyu gradyanlı
 * yuvarlatılmış tile içinde özel çizilmiş "H"; orta çizgi marka accent'inde
 * (siyah + tek accent vurgu = imza). Salt SVG, ölçeklenebilir, keskin.
 * `size` ile boyutlanır; header/footer gibi her yerde kullanılır.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hzr-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26262b" />
          <stop offset="55%" stopColor="#131316" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
      </defs>
      {/* Siyah tile + ince üst ışık kenarı (derinlik) */}
      <rect x="0" y="0" width="40" height="40" rx="11" fill="url(#hzr-logo-bg)" />
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="10.5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.10"
      />
      {/* H dikey barları (beyaz) */}
      <rect x="12" y="11" width="4.4" height="18" rx="2.2" fill="#ffffff" />
      <rect x="23.6" y="11" width="4.4" height="18" rx="2.2" fill="#ffffff" />
      {/* Orta çizgi — marka accent'i (imza vurgu) */}
      <rect x="14" y="17.8" width="12" height="4.4" rx="2.2" fill="var(--color-accent)" />
    </svg>
  );
}
