import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/site/section-header";
import { Button } from "@/components/site/button";
import { PhotoFrame } from "@/components/site/photo-frame";
import { photos } from "@/content/site/photos";
import type { SiteContact } from "@/lib/site-contact";

/**
 * İletişim bloğu: kısa davet + doğrudan kanallar. Bilgiler panelden yönetilir
 * (getSiteContact, DB-öncelikli); çağıran sayfa iletir.
 */
export async function HomeContact({
  locale,
  contact,
}: {
  locale: string;
  contact: SiteContact;
}) {
  const t = await getTranslations({ locale, namespace: "v4.home.contact" });
  const tel = contact.phone.replace(/[^\d+]/g, "");

  return (
    <SectionHeader id="iletisim" title={t("title")} className="pb-28 md:pb-36">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="max-w-[28ch] font-display text-title text-ink">{t("intro")}</p>
          <div className="mt-10">
            <Button href="/iletisim">{t("cta")}</Button>
          </div>
        </div>
        <PhotoFrame
          photo={photos.contactBosphorus}
          locale={locale}
          sizes="(min-width: 1024px) 480px, 92vw"
          ratio="aspect-[4/3]"
        />
      </div>

      <dl
        aria-label={t("channelsLabel")}
        className="mt-14 grid grid-cols-1 gap-x-6 text-[15px] sm:grid-cols-3"
      >
        <div className="border-t border-rule py-3">
          <dt className="text-graphite">{t("email")}</dt>
          <dd>
            <a href={`mailto:${contact.contactEmail}`} className="link text-ink">
              {contact.contactEmail}
            </a>
          </dd>
        </div>
        <div className="border-t border-rule py-3">
          <dt className="text-graphite">{t("whatsapp")}</dt>
          <dd>
            <a
              href={`https://wa.me/${contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-ink"
            >
              {t("whatsappLink")}
            </a>
          </dd>
        </div>
        <div className="border-t border-rule py-3">
          <dt className="text-graphite">{t("phone")}</dt>
          <dd>
            <a href={`tel:${tel}`} className="link tabular text-ink">
              {contact.phone}
            </a>
          </dd>
        </div>
      </dl>
    </SectionHeader>
  );
}
