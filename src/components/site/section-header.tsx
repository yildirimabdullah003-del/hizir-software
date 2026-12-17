import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Grid } from "./grid";

/**
 * Sitenin imzası olan asimetrik bölüm: solda (kolon 1-3) küçük grotesk başlık,
 * sağda (kolon 4-12) içerik. Başlık büyük harf DEĞİL, numara/ikon/mono yok.
 *
 *   <SectionHeader id="isler" title="İşler">...içerik...</SectionHeader>
 */
export function SectionHeader({
  id,
  title,
  children,
  className,
  contentClassName,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  const headingId = id ? `${id}-baslik` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-20 md:py-28", className)}
    >
      <Container>
        <Grid className="gap-y-6">
          <h2
            id={headingId}
            className="text-base font-medium text-ink md:col-span-3"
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
