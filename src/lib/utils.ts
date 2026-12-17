import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * globals.css'teki özel v4 yazı boyutları (--text-display ...). Tanıtılmazsa
 * tailwind-merge bunları renk sanar ve `text-ink` ile birlikte kullanınca siler.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "headline", "title", "lede", "body"] }],
    },
  },
});

/**
 * Tailwind sınıflarını çakışmasız birleştirir.
 * Örn: cn("px-2", condition && "px-4") -> çakışan px kuralları doğru çözülür.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Türkçe-güvenli küçük harf dönüşümü (ADR 0004).
 * JavaScript'in varsayılan toLowerCase()'i Türkçe 'İ/ı' harflerini bozar.
 */
export function toLowerTr(value: string) {
  return value.toLocaleLowerCase("tr-TR");
}

/**
 * Türkçe-güvenli büyük harf dönüşümü (ADR 0004).
 */
export function toUpperTr(value: string) {
  return value.toLocaleUpperCase("tr-TR");
}
