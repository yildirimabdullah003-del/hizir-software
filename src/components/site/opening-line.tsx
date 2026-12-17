import { cn } from "@/lib/utils";

/**
 * Sitenin tek orkestre anı: büyük serif cümlenin satırları sayfa yüklenirken
 * bir kez, 600ms'de maskeden açılır (CSS, JS yok). prefers-reduced-motion'da
 * hareket tamamen kapalı (globals.css). Satırları çağıran belirler.
 */
export function OpeningLine({
  lines,
  as: Tag = "h1",
  className,
}: {
  lines: string[];
  as?: "h1" | "h2" | "p";
  className?: string;
}) {
  return (
    <Tag className={cn("font-display text-display text-ink", className)}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="opening-line"
          style={{ "--line-index": i } as React.CSSProperties}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
