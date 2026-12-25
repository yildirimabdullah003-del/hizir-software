import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/site/container";
import { LogoMark } from "@/components/layout/logo-mark";
import { Grid } from "@/components/site/grid";
import { topics } from "@/content/site/topics";
import type { SiteContact } from "@/lib/site-contact";

/**
 * v4.1 alt bilgi: koyu panel (Gece). Solda stüdyo cümlesi, sağda
 * sayfalar / iletişim / yasal. İletişim bilgileri panelden yönetilir
 * (Admin > Ayarlar); layout DB-öncelikli okuyup `contact` ile geçirir.
 */
export function SiteFooter({ contact }: { contact: SiteContact }) {
  const t = useTranslations("v4.common");
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="tone-night text-[15px]">
      <Container className="py-16">
        <Grid className="gap-y-10">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 font-medium text-night-ink">
              <LogoMark size={32} className="ring-1 ring-white/15" />
              HIZIR Software
            </Link>
            <p className="mt-2 max-w-sm text-night-graphite">{t("footer.statement")}</p>
          </div>

          <FooterGroup title={t("footer.pagesTitle")} className="md:col-span-2 md:col-start-6">
            {siteConfig.navItems.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="link text-night-graphite hover:text-night-ink">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup title={t("footer.contactTitle")} className="md:col-span-3">
            <li>
              <a href={`mailto:${contact.contactEmail}`} className="link text-night-graphite [overflow-wrap:anywhere]">
                {contact.contactEmail}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link tabular text-night-graphite"
              >
                {contact.phone}
              </a>
            </li>
            {contact.socialLinks.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-night-graphite"
                >
                  {social.name}
                </a>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup title={t("footer.legalTitle")} className="md:col-span-2">
            <li>
              <Link href="/gizlilik" className="link text-night-graphite">
                {t("footer.privacy")}
              </Link>
            </li>
            <li>
              <Link href="/kullanim-kosullari" className="link text-night-graphite">
                {t("footer.terms")}
              </Link>
            </li>
          </FooterGroup>
        </Grid>

        {/* Arama sayfaları yalnızca Türkçe (src/content/site/topics.ts). */}
        {locale === "tr" ? (
          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link href={`/${topic.slug}`} className="link text-night-graphite hover:text-night-ink">
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="tabular mt-16 text-sm text-night-graphite">
          © {year} HIZIR Software. {t("footer.rights")}
        </p>
      </Container>
    </footer>
  );
}

function FooterGroup({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="font-medium text-night-ink">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2">{children}</ul>
    </div>
  );
}
