import type { Localized, WorkEntry } from "./types";
import { varolBayiPortali } from "./varol-bayi-portali";
import { ulusanlarOto } from "./ulusanlar-oto";
import { varolLastikWeb } from "./varol-lastik-web";
import { nadideSacAtolyesi } from "./nadide-sac-atolyesi";
import { otoGaleri } from "./oto-galeri";
import { weParfum } from "./we-parfum";
import { aureliosSaat } from "./aurelios-saat";
import { veraristaMedia } from "./verarista-media";

export type { Localized, WorkEntry, WorkImage, WorkKind, WorkLink } from "./types";

const ALL: WorkEntry[] = [
  varolBayiPortali,
  ulusanlarOto,
  varolLastikWeb,
  otoGaleri,
  nadideSacAtolyesi,
  weParfum,
  aureliosSaat,
  // published: false — Verarista'nın yazılı izni gelene kadar yayınlanmaz.
  veraristaMedia,
].sort((a, b) => a.order - b.order);

/**
 * Kodda yayına açık işler, varsayılan sırasıyla. Sayfalar bunu değil,
 * panel ayarlarını (gizle, sırala, bağlantı) uygulayan `@/lib/work` okumalarını kullanır.
 */
export function getCodeWork(): WorkEntry[] {
  return ALL.filter((w) => w.published);
}

/** Yerelleştirilmiş metni seçer. */
export function pick(value: Localized, locale: string): string {
  return locale === "en" ? value.en : value.tr;
}
