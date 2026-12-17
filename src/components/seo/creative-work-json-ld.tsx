import { siteConfig } from "@/config/site";
import { pick } from "@/content/work";
import type { WorkEntry } from "@/content/work/types";
import { absoluteUrl } from "@/lib/seo";

/**
 * Vaka sayfası için Schema.org CreativeWork. Yalnızca içerik dosyasındaki
 * gerçek alanlar: ad, özet, yıl, kapak görseli. Puan/yorum eklenmez.
 * creator, layout'taki OrganizationJsonLd düğümüne @id ile bağlanır.
 */
export function CreativeWorkJsonLd({
  work,
  locale,
}: {
  work: WorkEntry;
  locale: string;
}) {
  const url = absoluteUrl(locale, `/calismalar/${work.slug}`);

  const json = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: `${work.client} — ${pick(work.title, locale)}`,
    description: pick(work.summary, locale),
    creator: { "@id": `${siteConfig.url}#organization` },
    dateCreated: String(work.year),
    image: `${siteConfig.url}${work.cover.src}`,
    url,
    inLanguage: locale,
    genre: pick(work.sector, locale),
  };

  return (
    <script
      type="application/ld+json"
      // İçerik statik dosyalardan gelir; kullanıcı girdisi yok. "<" kaçışı
      // metinde olası "</script>" dizisine karşı ek önlem.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(json).replace(/</g, "\\u003c"),
      }}
    />
  );
}
