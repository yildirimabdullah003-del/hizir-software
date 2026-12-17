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
}
