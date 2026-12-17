import { useTranslations } from "next-intl";
import type { WorkEntry } from "@/content/work";
import { cn } from "@/lib/utils";

/**
 * Dürüstlük notları: ekranlar örnek veriyle çekildiyse ve/veya görseller
 * üretken araçlarla hazırlandıysa görselin yanında gösterilir. Not yoksa hiçbir şey çizmez.
 */
export function CaseNotes({ work, className }: { work: WorkEntry; className?: string }) {
  const t = useTranslations("v4.common.work");
  const notes = [
    work.sampleData ? t("sampleData") : null,
    work.redacted ? t("redacted") : null,
    work.generatedImagery ? t("generatedImagery") : null,
  ].filter((note): note is string => note !== null);

  if (notes.length === 0) return null;

  return (
    <p className={cn("text-[15px] text-graphite", className)}>{notes.join(" ")}</p>
  );
}
