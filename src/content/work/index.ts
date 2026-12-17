import type { Localized, WorkEntry } from "./types";
import { varolBayiPortali } from "./varol-bayi-portali";
import { varolLastikWeb } from "./varol-lastik-web";
import { nadideSacAtolyesi } from "./nadide-sac-atolyesi";
import { weParfum } from "./we-parfum";
import { hizirParfum } from "./hizir-parfum";
import { aureliosSaat } from "./aurelios-saat";
import { veraristaMedia } from "./verarista-media";

export type { Localized, WorkEntry, WorkImage, WorkKind, WorkLink } from "./types";

const ALL: WorkEntry[] = [
  varolBayiPortali,
  varolLastikWeb,
  nadideSacAtolyesi,
  weParfum,
  hizirParfum,
  aureliosSaat,
  // published: false — Verarista'nın yazılı izni gelene kadar yayınlanmaz.
  veraristaMedia,
].sort((a, b) => a.order - b.order);

/** Yayınlanan tüm işler, sıralı. */
export function getPublishedWork(): WorkEntry[] {
  return ALL.filter((w) => w.published);
}

/** Ana sayfada gösterilen işler (ilk eleman büyük gösterilir). */
export function getFeaturedWork(): WorkEntry[] {
  return getPublishedWork().filter((w) => w.featured);
}

/** Slug ile yayınlanan iş; yoksa undefined (vaka sayfası 404 verir). */
export function getWork(slug: string): WorkEntry | undefined {
  return getPublishedWork().find((w) => w.slug === slug);
}

/** Listede bir sonraki iş (sonuncudan sonra başa döner). */
export function getNextWork(slug: string): WorkEntry {
  const list = getPublishedWork();
  const i = list.findIndex((w) => w.slug === slug);
  return list[(i + 1) % list.length];
}

/** Yerelleştirilmiş metni seçer. */
export function pick(value: Localized, locale: string): string {
  return locale === "en" ? value.en : value.tr;
}
