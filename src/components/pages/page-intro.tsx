import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";

/**
 * İç sayfaların açılışı: sayfanın tek h1'i (serif, kolon 1-9) ve altında kısa
 * giriş (kolon 1-6). İsteğe bağlı `aside` sağ kolona (10-12) künye olarak düşer.
 */
export function PageIntro({
  title,
  intro,
  aside,
}: {
  title: string;
  intro: string;
  aside?: React.ReactNode;
}) {
  return (
    <Container as="header" className="pt-16 pb-8 md:pt-24 md:pb-12">
      <Grid className="gap-y-8">
        <h1 className="font-display text-headline text-balance text-ink md:col-span-9">
          {title}
        </h1>
        <p className="max-w-[68ch] text-lede text-graphite md:col-span-6 md:col-start-1">
          {intro}
        </p>
        {aside ? (
          <div className="text-[15px] md:col-span-3 md:col-start-10 md:self-end">
            {aside}
          </div>
        ) : null}
      </Grid>
    </Container>
  );
}
