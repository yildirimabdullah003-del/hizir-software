import { siteConfig } from "@/config/site";
import type { Topic } from "@/content/site/topics";
import { absoluteUrl } from "@/lib/seo";

/**
 * Arama sayfası için Service + BreadcrumbList. Sağlayıcı, layout'taki
 * OrganizationJsonLd düğümüne @id ile bağlanır. Fiyat ve puan eklenmez.
 */
export function TopicJsonLd({ topic }: { topic: Topic }) {
  const url = absoluteUrl("tr", `/${topic.slug}`);
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: topic.title,
        serviceType: topic.label,
        description: topic.description,
        url,
        areaServed: { "@type": "Country", name: "Türkiye" },
        provider: { "@id": `${siteConfig.url}#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "HIZIR Software", item: absoluteUrl("tr") },
          { "@type": "ListItem", position: 2, name: "Hizmetler", item: absoluteUrl("tr", "/hizmetler") },
          { "@type": "ListItem", position: 3, name: topic.label, item: url },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}
