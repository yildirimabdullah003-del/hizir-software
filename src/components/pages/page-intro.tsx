import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { PhotoFrame } from "@/components/site/photo-frame";
import type { SitePhoto } from "@/content/site/photos";

/**
 * İç sayfaların açılışı: sayfanın tek h1'i (serif, kolon 1-9) ve altında kısa
 * giriş (kolon 1-6). İsteğe bağlı `aside` sağ kolona (10-12) künye olarak düşer;
 * isteğe bağlı `photo` (Unsplash, src/content/site/photos.ts) altında geniş durur.
 */
export function PageIntro({
  title,
  intro,
  aside,
  photo,
  locale,
}: {
  title: string;
  intro: string;
  aside?: React.ReactNode;
  photo?: SitePhoto;
  locale?: string;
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
      {photo && locale ? (
        <PhotoFrame
          photo={photo}
          locale={locale}
          priority
          sizes="(min-width: 1440px) 1328px, 94vw"
          ratio="aspect-[16/10] md:aspect-[21/8]"
          className="mt-12 md:mt-16"
        />
      ) : null}
    </Container>
  );
}
