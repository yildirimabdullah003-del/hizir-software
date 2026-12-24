import { cache } from "react";
import { z } from "zod";
import { getCodeWork, type WorkEntry } from "@/content/work";
import { prisma } from "@/lib/prisma";

/**
 * İşlerin TEK okuma noktası: içerik koddan (src/content/work), görünürlük/sıra/canlı
 * bağlantı panelden (Admin > İşler, SiteSetting "work") gelir. Kayıt yoksa, bozuksa
 * veya DB'ye ulaşılamazsa koddaki değerler geçerlidir; public sayfa asla çökmez.
 */
export const WORK_SETTING_KEY = "work";

export const workSettingsSchema = z.array(
  z.object({
    slug: z.string().min(1),
    visible: z.boolean(),
    featured: z.boolean(),
    /** Boş: koddaki bağlantı (varsa) kullanılır. */
    liveUrl: z.union([
      z.literal(""),
      z.url({ protocol: /^https?$/, error: "Site adresi https:// ile başlayan geçerli bir adres olmalı." }),
    ]),
  })
);

export type WorkSettings = z.infer<typeof workSettingsSchema>;

/** Kayıtlı ayarları koddaki işlere uygular; dizi sırası sitedeki sıradır. */
export function applyWorkSettings(settings: WorkSettings): { work: WorkEntry; visible: boolean }[] {
  const position = (slug: string) => {
    const i = settings.findIndex((s) => s.slug === slug);
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  return getCodeWork()
    .map((work) => {
      const s = settings.find((x) => x.slug === work.slug);
      if (!s) return { work, visible: true };
      const host = s.liveUrl ? new URL(s.liveUrl).hostname.replace(/^www\./, "") : "";
      const changed = s.liveUrl && s.liveUrl !== work.liveUrl?.href;
      return {
        visible: s.visible,
        work: {
          ...work,
          featured: s.featured,
          ...(changed ? { domain: host, liveUrl: { href: s.liveUrl, label: { tr: host, en: host } } } : {}),
        },
      };
    })
    .sort((a, b) => position(a.work.slug) - position(b.work.slug));
}

/** Yayınlanan tüm işler, sıralı. */
export const getPublishedWork = cache(async (): Promise<WorkEntry[]> => {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: WORK_SETTING_KEY } });
    const parsed = workSettingsSchema.safeParse(row?.value);
    if (!parsed.success) return getCodeWork();
    return applyWorkSettings(parsed.data)
      .filter((x) => x.visible)
      .map((x) => x.work);
  } catch {
    return getCodeWork();
  }
});

/** Ana sayfada gösterilen işler (ilk eleman büyük gösterilir). */
export async function getFeaturedWork(): Promise<WorkEntry[]> {
  return (await getPublishedWork()).filter((w) => w.featured);
}

/** Slug ile yayınlanan iş; yoksa undefined (vaka sayfası 404 verir). */
export async function getWork(slug: string): Promise<WorkEntry | undefined> {
  return (await getPublishedWork()).find((w) => w.slug === slug);
}

/** Listede bir sonraki iş (sonuncudan sonra başa döner). */
export async function getNextWork(slug: string): Promise<WorkEntry> {
  const list = await getPublishedWork();
  const i = list.findIndex((w) => w.slug === slug);
  return list[(i + 1) % list.length];
}
