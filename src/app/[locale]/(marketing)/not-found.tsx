import { getTranslations } from "next-intl/server";
import { Button } from "@/components/site/button";
import { Container } from "@/components/site/container";

/**
 * (marketing) grubunun 404 sınırı. Hem [...rest] catch-all'undan hem de
 * dynamicParams=false olan [slug] gibi rotaların notFound() çağrılarından
 * buraya düşülür; sayfa, grup layout'u sayesinde header/footer ile çıkar.
 * v4: sade serif başlık, tek ana eylem (site/Button), etiket yok.
 */
export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <Container className="py-32 sm:py-40">
      <h1 className="max-w-[20ch] font-display text-headline text-ink">{t("title")}</h1>
      <p className="mt-6 max-w-[48ch] text-lede text-graphite">{t("description")}</p>
      <div className="mt-10">
        <Button href="/">{t("backHome")}</Button>
      </div>
    </Container>
  );
}
