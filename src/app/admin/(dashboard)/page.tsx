import Link from "next/link";
import {
  getDailySeries,
  getTopPaths,
  getTotals,
  getWhatsappClicks,
} from "@/features/admin/analytics/data";
import { formatDateTime } from "@/features/admin/format";
import { countSubmissionsByStatus, listSubmissions } from "@/features/admin/submissions/data";
import { StatusBadge } from "@/features/admin/submissions/status-badge";
import { getCodeWork } from "@/content/work";
import { TrafficChart } from "./traffic-chart";

const PAGE_LABELS: Record<string, string> = {
  "": "Ana sayfa",
  "/calismalar": "İşler",
  "/hizmetler": "Hizmetler",
  "/hakkimizda": "Stüdyo",
  "/iletisim": "İletişim",
  "/gizlilik": "Gizlilik",
  "/kullanim-kosullari": "Kullanım koşulları",
};

/** "/en/calismalar/we-parfum" → "WE, vaka (İngilizce)" gibi okunur bir ad. */
function pageLabel(path: string): string {
  const [, locale, rest = ""] = path.match(/^\/(tr|en)(\/.*?)?\/?$/) ?? [];
  if (!locale) return path;
  const work = getCodeWork().find((w) => rest === `/calismalar/${w.slug}`);
  const name = work ? `${work.client}: ${work.title.tr}` : (PAGE_LABELS[rest] ?? rest);
  return locale === "en" ? `${name} (İngilizce)` : name;
}

/** Hata olursa null döner: bir bölümün sorunu diğerlerini kapatmasın. */
async function safe<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch (err) {
    console.error("[admin] genel bakış verisi okunamadı:", err);
    return null;
  }
}

export default async function AdminDashboardPage() {
  const [counts, submissions, traffic] = await Promise.all([
    safe(countSubmissionsByStatus()),
    safe(listSubmissions()),
    safe(
      Promise.all([
        getDailySeries(14),
        getTotals(1),
        getTotals(7),
        getTotals(30),
        getWhatsappClicks(30),
        getTopPaths(30),
      ])
    ),
  ]);
  const recent = submissions?.filter((s) => s.status !== "SPAM").slice(0, 5);
  const failed = !counts || !submissions || !traffic;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Genel bakış</h1>

      {failed ? (
        <p role="alert" className="mt-4 rounded-xl border border-border bg-background p-4 text-sm text-warning">
          Bazı bilgiler şu an okunamadı. Veritabanı uykudan uyanıyor olabilir, birkaç saniye sonra
          sayfayı yenileyin.
        </p>
      ) : null}

      <section aria-labelledby="mesajlar" className="mt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="mesajlar" className="text-lg font-semibold">
            {counts?.NEW ? `${counts.NEW} yeni mesaj` : "Mesajlar"}
          </h2>
          <Link href="/admin/submissions" className="text-sm text-accent hover:underline">
            Tüm mesajlar
          </Link>
        </div>
        {recent?.length === 0 ? (
          <p className="mt-3 rounded-xl border border-border bg-background p-5 text-sm text-muted-foreground">
            İletişim formundan mesaj gelince burada görünür.
          </p>
        ) : null}
        {recent?.length ? (
          <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-background">
            {recent.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/admin/submissions/${s.id}`}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-3.5 text-sm transition-colors hover:bg-muted"
                >
                  <span className="min-w-0 flex-1 basis-48">
                    <span className="block font-medium">{s.name}</span>
                    <span className="block truncate text-muted-foreground">{s.message}</span>
                  </span>
                  <StatusBadge status={s.status} />
                  <time className="text-xs text-muted-foreground">{formatDateTime(s.createdAt)}</time>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {traffic ? <Traffic data={traffic} /> : null}
    </div>
  );
}

function Traffic({
  data: [series, today, last7, last30, whatsapp, topPaths],
}: {
  data: [
    Awaited<ReturnType<typeof getDailySeries>>,
    Awaited<ReturnType<typeof getTotals>>,
    Awaited<ReturnType<typeof getTotals>>,
    Awaited<ReturnType<typeof getTotals>>,
    number,
    Awaited<ReturnType<typeof getTopPaths>>,
  ];
}) {
  const tiles = [
    { title: "Bugün", value: today.visitors, note: `ziyaretçi, ${today.pageviews} görüntülenme` },
    { title: "Son 7 gün", value: last7.visitors, note: `ziyaretçi, ${last7.pageviews} görüntülenme` },
    { title: "Son 30 gün", value: last30.visitors, note: `ziyaretçi, ${last30.pageviews} görüntülenme` },
    { title: "WhatsApp düğmesi", value: whatsapp, note: "tıklama, son 30 gün" },
  ];

  return (
    <section aria-labelledby="trafik" className="mt-10">
      <h2 id="trafik" className="text-lg font-semibold">
        Site trafiği
      </h2>
      <dl className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.title} className="rounded-xl border border-border bg-background p-4">
            <dt className="text-sm text-muted-foreground">{tile.title}</dt>
            <dd>
              <span className="mt-1 block text-2xl font-semibold tabular-nums">
                {tile.value.toLocaleString("tr-TR")}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{tile.note}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 grid gap-3 xl:grid-cols-[2fr_1fr]">
        <TrafficChart data={series} />
        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-sm font-semibold">En çok bakılan sayfalar, son 30 gün</h3>
          {topPaths.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">Henüz ziyaret yok.</p>
          ) : (
            <ul className="mt-2 divide-y divide-border">
              {topPaths.map((p) => (
                <li key={p.path} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="min-w-0 truncate" title={p.path}>
                    {pageLabel(p.path)}
                  </span>
                  <span className="shrink-0 font-medium tabular-nums">{p.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Sayım çerezsizdir ve kişisel bilgi tutmaz. Kendi ziyaretleriniz de sayılır.
      </p>
    </section>
  );
}
