import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import type { SiteContact } from "@/lib/site-contact";

/**
 * v4 alt bilgi: beyaz zemin, üstte tek çizgi. Solda stüdyo cümlesi, sağda
 * sayfalar / iletişim / yasal. İletişim bilgileri panelden yönetilir
 * (Admin > Ayarlar); layout DB-öncelikli okuyup `contact` ile geçirir.
 */
export function SiteFooter({ contact }: { contact: SiteContact }) {
  const t = useTranslations("v4.common");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-paper text-[15px]">
      <Container className="py-16">
        <Grid className="gap-y-10">
          <div className="md:col-span-5">
            <Link href="/" className="font-medium text-ink">
              HIZIR Software
            </Link>
            <p className="mt-2 max-w-sm text-graphite">{t("footer.statement")}</p>
          </div>

          <FooterGroup title={t("footer.pagesTitle")} className="md:col-span-2 md:col-start-6">
            {siteConfig.navItems.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="link text-graphite hover:text-ink">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup title={t("footer.contactTitle")} className="md:col-span-3">
            <li>
              <a href={`mailto:${contact.contactEmail}`} className="link text-graphite">
                {contact.contactEmail}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link tabular text-graphite"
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
                  className="link text-graphite"
                >
                  {social.name}
                </a>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup title={t("footer.legalTitle")} className="md:col-span-2">
            <li>
              <Link href="/gizlilik" className="link text-graphite">
                {t("footer.privacy")}
              </Link>
            </li>
            <li>
              <Link href="/kullanim-kosullari" className="link text-graphite">
                {t("footer.terms")}
              </Link>
            </li>
          </FooterGroup>
        </Grid>

        <p className="tabular mt-16 text-sm text-graphite">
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
      <h2 className="font-medium text-ink">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2">{children}</ul>
    </div>
  );
}
