/** Panel tarihleri her zaman Türkiye saatiyle yazılır (sunucu UTC çalışır). */
const TZ = "Europe/Istanbul";

export function formatDate(date: Date): string {
  return date.toLocaleDateString("tr-TR", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDateTime(date: Date): string {
  return date.toLocaleString("tr-TR", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** İsimden baş harfleri üretir (avatar için). */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const letters =
    parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0];
  return letters.toLocaleUpperCase("tr-TR");
}
