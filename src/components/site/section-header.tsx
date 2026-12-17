import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Grid } from "./grid";

/** Bölüm zemini: beyaz ve taş dönüşümlü; sayfada tek koyu (gece) bölüm. */
export type SectionTone = "paper" | "stone" | "night";

export const TONE_CLASSES: Record<SectionTone, string> = {
  paper: "bg-paper text-ink",
  stone: "bg-stone text-ink",
  night: "tone-night",
};

/**
 * Sitenin imzası olan asimetrik bölüm: solda (kolon 1-3) küçük grotesk başlık,
 * sağda (kolon 4-12) içerik. Başlık büyük harf DEĞİL, numara/ikon/mono yok.
 * `tone` ile bölümler beyaz/taş arasında dönüşümlü ritim kurar (DESIGN.md v4.1).
 *
 *   <SectionHeader id="isler" title="İşler" tone="stone">...içerik...</SectionHeader>
 */
export function SectionHeader({
  id,
  title,
  tone = "paper",
  children,
  className,
  contentClassName,
}: {
  id?: string;
  title: string;
  tone?: SectionTone;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  const headingId = id ? `${id}-baslik` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-20 md:py-28", TONE_CLASSES[tone], className)}
    >
      <Container>
        <Grid className="gap-y-6">
          <h2
            id={headingId}
            className={cn(
              "text-base font-semibold md:col-span-3",
              tone === "night" ? "text-night-ink" : "text-ink"
            )}
          >
            {title}
          </h2>
          <div className={cn("min-w-0 md:col-span-9", contentClassName)}>
            {children}
          </div>
        </Grid>
      </Container>
    </section>
  );
}
