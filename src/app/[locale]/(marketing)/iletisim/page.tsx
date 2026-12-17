import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/site/container";
import { Grid } from "@/components/site/grid";
import { photos } from "@/content/site/photos";
import { PageIntro } from "@/components/pages/page-intro";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactInfo, type ContactChannel } from "@/components/sections/contact-info";
import { getSiteContact, type SiteContact } from "@/lib/site-contact";
import { absoluteUrl, buildOpenGraph, localeAlternates } from "@/lib/seo";

const PATH = "/iletisim";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v4.pages.contact.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: absoluteUrl(locale, PATH),
      languages: localeAlternates(PATH),
    },
    openGraph: buildOpenGraph({
      locale,
      path: PATH,
      title: t("title"),
      description: t("description"),
    }),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // İletişim bilgileri panelden yönetilir (Admin > Ayarlar) — DB-öncelikli.
  const contact = await getSiteContact();

  return (
    <>
      <ContactIntro />
      <Container className="pt-8 pb-24 md:pt-12 md:pb-32">
        <Grid className="gap-y-16">
          <FormSection />
          <div className="md:col-span-4 md:col-start-9">
            <Channels contact={contact} />
          </div>
        </Grid>
      </Container>
    </>
  );
}

function ContactIntro() {
  const t = useTranslations("v4.pages.contact");
  const locale = useLocale();
  return <PageIntro title={t("title")} intro={t("intro")} photo={photos.contactIstanbul} locale={locale} />;
}

function FormSection() {
  const t = useTranslations("v4.pages.contact");
  return (
    <section aria-labelledby="iletisim-form" className="md:col-span-7">
      <h2 id="iletisim-form" className="mb-6 text-base font-medium text-ink">
        {t("formTitle")}
      </h2>
      <ContactForm />
    </section>
  );
}

/** Telefon değerinden tel: bağlantısı (0545 ... biçimi +90545... olur). */
function telHref(phone: string, whatsappNumber: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `tel:+90${digits.slice(1)}`;
  if (digits) return `tel:+${digits}`;
  return `tel:+${whatsappNumber}`;
}

function Channels({ contact }: { contact: SiteContact }) {
  const t = useTranslations("v4.pages.contact");
  const instagram = contact.socialLinks.find((l) => l.icon === "instagram");
  const instagramHandle = instagram?.href.split("/").filter(Boolean).pop();

  const channels: ContactChannel[] = [
    {
      label: t("channels.email"),
      value: contact.contactEmail,
      href: `mailto:${contact.contactEmail}`,
    },
  ];
  if (contact.whatsappNumber) {
    channels.push({
      label: t("channels.whatsapp"),
      value: contact.phone || `+${contact.whatsappNumber}`,
      href: `https://wa.me/${contact.whatsappNumber}`,
      external: true,
    });
  }
  if (contact.phone) {
    channels.push({
      label: t("channels.phone"),
      value: contact.phone,
      href: telHref(contact.phone, contact.whatsappNumber),
    });
  }
  if (instagram) {
    channels.push({
      label: t("channels.instagram"),
      value: instagramHandle ? `@${instagramHandle}` : "Instagram",
      href: instagram.href,
      external: true,
    });
  }

  return (
    <ContactInfo
      title={t("channels.title")}
      channels={channels}
      nextTitle={t("next.title")}
      nextBody={t("next.body")}
    />
  );
}
