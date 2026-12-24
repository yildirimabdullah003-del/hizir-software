/**
 * İşler (vaka) içerik modeli — v4. Kaynak `docs/redesign-v4/cases/<slug>/case.json`.
 * Admin/Prisma'ya bağlı değildir; statik içeriktir (bkz. docs/redesign-v4/PLAN.md "Mimari karar").
 */

export type Localized = { tr: string; en: string };

/** "client" = gerçek müşteri işi, "studio" = stüdyo çalışması (kurgu marka). */
export type WorkKind = "client" | "studio";

export interface WorkImage {
  src: string;
  alt: Localized;
  width: number;
  height: number;
  device: "desktop" | "mobile";
}

export interface WorkLink {
  href: string;
  /** Bağlantının dürüst etiketi, ör. "Bayi girişi (yalnızca yetkili bayiler)". */
  label: Localized;
}

export interface WorkEntry {
  slug: string;
  kind: WorkKind;
  client: string;
  sector: Localized;
  year: number;
  title: Localized;
  summary: Localized;
  challenge: Localized;
  approach: Localized;
  highlights: Localized[];
  stack: string[];
  liveUrl: WorkLink | null;
  /** Sitenin alan adı; kartta ve künyede yazar. `liveUrl` boşsa "yakında" notuyla, bağlantısız görünür. */
  domain?: string;
  cover: WorkImage;
  images: WorkImage[];
  /** Sıralama (küçük önce). */
  order: number;
  /** Ana sayfada görünür. */
  featured: boolean;
  /** false ise hiçbir yerde (liste, vaka sayfası, sitemap) görünmez. */
  published: boolean;
  /** Görseller üretken araçlarla hazırlandı → vaka sayfasında not gösterilir. */
  generatedImagery: boolean;
  /** Ekranlar örnek/uydurma veriyle çekildi → "Örnek veri" notu gösterilir. */
  sampleData: boolean;
  /** Gerçek ekranlarda fiyat, tutar ve bayi/kişi adları bulanıklaştırıldı. */
  redacted?: boolean;
  /**
   * Kartın kendi rengi (Apple'daki ürün renkleri gibi): görselin oturduğu panel.
   * Sayfa zemini her zaman sade kalır; renk yalnızca bu panelin içinde.
   */
  accent: WorkAccent;
  /** Sitenin giriş anının sessiz, döngülü kaydı (varsa). Kapak görseli poster olur. */
  loop?: WorkLoop;
  /** Döngünün yanında duran işlevsel ekran (ör. hesaplayıcı, arama). */
  feature?: WorkImage;
}

export interface WorkAccent {
  /** Panel zemin rengi (hex). */
  panel: string;
  /** Panel koyu mu? (üstündeki ince metin/çizgi kontrastı için) */
  dark: boolean;
}

export interface WorkLoop {
  src: string;
  /** Videonun ilk karesi — video oynamadan önce ve hareket azaltıldığında görünür. */
  poster: string;
  width: number;
  height: number;
}
