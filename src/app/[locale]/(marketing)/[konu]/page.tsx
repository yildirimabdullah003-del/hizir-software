import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/site/button";
import { SectionHeader, type SectionTone } from "@/components/site/section-header";
import { WorkCard } from "@/components/site/work-card";
import { PageIntro } from "@/components/pages/page-intro";
import { ContactInvite } from "@/components/pages/contact-invite";
import { TopicJsonLd } from "@/components/seo/topic-json-ld";
import { getTopic, topics } from "@/content/site/topics";
import type { WorkEntry } from "@/content/work";
import { absoluteUrl, buildOpenGraph } from "@/lib/seo";
import { getWork } from "@/lib/work";

type Params = { params: Promise<{ locale: string; konu: string }> };

export function generateStaticParams() {
  return topics.map((t) => ({ locale: "tr", konu: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, konu } = await params;
  const topic = getTopic(konu);
  if (!topic) return {};
  const path = `/${topic.slug}`;

  return {
    title: topic.metaTitle,
    description: topic.description,
    // Yalnızca Türkçe sayfa: hreflang listesi İngilizce karşılık göstermez.
    alternates: {
      canonical: absoluteUrl("tr", path),
      languages: { tr: absoluteUrl("tr", path), "x-default": absoluteUrl("tr", path) },
    },
    openGraph: buildOpenGraph({ locale, path, title: topic.metaTitle, description: topic.description }),
  };
}

/** Arama sayfası: tek bir ihtiyacın cevabı (içerik: src/content/site/topics.ts). */
export default async function TopicPage({ params }: Params) {
  const { locale, konu } = await params;
  const topic = getTopic(konu);
  if (!topic) notFound();
  if (locale !== "tr") permanentRedirect(`/${locale}/hizmetler`);
  setRequestLocale(locale);

  const work = (await Promise.all(topic.work.map((slug) => getWork(slug)))).filter(
    (w): w is WorkEntry => Boolean(w)
  );
  const tone = (i: number): SectionTone => (i % 2 === 0 ? "stone" : "paper");
  const afterSections = topic.sections.length + (work.length > 0 ? 1 : 0);

  return (
    <>
      <TopicJsonLd topic={topic} />
      <PageIntro
        title={topic.title}
        intro={topic.intro}
        aside={<Button href="/iletisim">Projenizi anlatın</Button>}
      />

      {topic.sections.map((s, i) => (
        <SectionHeader key={s.title} id={`bolum-${i + 1}`} title={s.title} tone={tone(i)}>
          <p className="max-w-[40ch] font-display text-title text-ink">{s.lead}</p>
          {s.body?.map((p) => (
            <p key={p} className="mt-6 max-w-[60ch] text-body text-graphite">
              {p}
            </p>
          ))}
          {s.list ? (
            <ul className="mt-8 max-w-[60ch] divide-y divide-rule border-y border-rule text-body text-ink">
              {s.list.map((item) => (
                <li key={item} className="py-3">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </SectionHeader>
      ))}

      {work.length > 0 ? (
        <SectionHeader id="isler" title="Bu alandaki işlerimiz" tone={tone(topic.sections.length)}>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
            {work.map((w) => (
              <li key={w.slug}>
                <WorkCard work={w} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </SectionHeader>
      ) : null}

      <SectionHeader id="sorular" title="Sık sorulanlar" tone={tone(afterSections)}>
        <dl className="max-w-[60ch] space-y-10">
          {topic.faq.map((f) => (
            <div key={f.q}>
              <dt className="text-xl font-semibold text-ink">{f.q}</dt>
              <dd className="mt-3 text-body text-graphite">{f.a}</dd>
            </div>
          ))}
        </dl>
      </SectionHeader>
      <ContactInvite tone={tone(afterSections + 1)} />
    </>
  );
}
