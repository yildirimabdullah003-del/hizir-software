import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isPreviewMode, previewAnalytics } from "@/features/admin/preview";

export type DailyPoint = { day: string; pageviews: number; visitors: number };
export type Totals = { pageviews: number; visitors: number };
export type PathCount = { path: string; count: number };

// Postgres bigint -> number güvenli dönüşümü (count'lar bigint döner).
function n(v: unknown): number {
  return typeof v === "bigint" ? Number(v) : Number(v ?? 0);
}

/**
 * createdAt UTC tutulur; günler Türkiye saatine göre sayılır. "days = 1" bugünün
 * gece yarısından itibaren, 7 bugün dahil son yedi gün demektir.
 */
const sinceDay = (days: number) => Prisma.sql`
  "createdAt" >= (date_trunc('day', now() AT TIME ZONE 'Europe/Istanbul')
    - make_interval(days => ${days - 1}::int))
    AT TIME ZONE 'Europe/Istanbul' AT TIME ZONE 'UTC'`;

/** Son `days` günün günlük görüntülenme + tekil ziyaretçi serisi. */
export async function getDailySeries(days = 14): Promise<DailyPoint[]> {
  if (isPreviewMode()) return previewAnalytics.daily(days);

  const rows = await prisma.$queryRaw<
    { day: string; pageviews: bigint; visitors: bigint }[]
  >`
    SELECT to_char("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Europe/Istanbul', 'YYYY-MM-DD') AS day,
           count(*) AS pageviews,
           count(DISTINCT "visitorId") AS visitors
    FROM "AnalyticsEvent"
    WHERE type = 'pageview' AND ${sinceDay(days)}
    GROUP BY day;
  `;

  // Boş günleri 0'la doldur (grafikte kesintisiz eksen için).
  const byDay = new Map(rows.map((r) => [r.day, r]));
  // sv-SE biçimi YYYY-MM-DD verir.
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(`${today}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - (days - 1 - i));
    const day = d.toISOString().slice(0, 10);
    const hit = byDay.get(day);
    return { day, pageviews: n(hit?.pageviews), visitors: n(hit?.visitors) };
  });
}

/** Son `days` gün için toplam görüntülenme + tekil ziyaretçi. */
export async function getTotals(days: number): Promise<Totals> {
  if (isPreviewMode()) return previewAnalytics.totals(days);

  const rows = await prisma.$queryRaw<{ pageviews: bigint; visitors: bigint }[]>`
    SELECT count(*) AS pageviews, count(DISTINCT "visitorId") AS visitors
    FROM "AnalyticsEvent"
    WHERE type = 'pageview' AND ${sinceDay(days)};
  `;
  return { pageviews: n(rows[0]?.pageviews), visitors: n(rows[0]?.visitors) };
}

/** Sitedeki WhatsApp düğmesine tıklama sayısı. */
export async function getWhatsappClicks(days = 30): Promise<number> {
  if (isPreviewMode()) return previewAnalytics.whatsapp();

  const rows = await prisma.$queryRaw<{ count: bigint }[]>`
    SELECT count(*) AS count FROM "AnalyticsEvent"
    WHERE type = 'whatsapp_click' AND ${sinceDay(days)};
  `;
  return n(rows[0]?.count);
}

/** En çok görüntülenen sayfalar — son `days` gün. */
export async function getTopPaths(days = 30, limit = 6): Promise<PathCount[]> {
  if (isPreviewMode()) return previewAnalytics.topPaths();

  const rows = await prisma.$queryRaw<{ path: string; count: bigint }[]>`
    SELECT path, count(*) AS count
    FROM "AnalyticsEvent"
    WHERE type = 'pageview'
      AND ${sinceDay(days)}
    GROUP BY path
    ORDER BY count DESC
    LIMIT ${limit};
  `;
  return rows.map((r) => ({ path: r.path, count: n(r.count) }));
}
