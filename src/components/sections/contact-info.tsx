/**
 * v4 doğrudan iletişim kanalları: ikon kutusu, gradyan ve hover hareketi yok.
 * Kanal adı solda (ikincil), değer sağda bağlantı olarak — künye satırı gibi.
 * Değerler `getSiteContact()`'tan gelir (Admin > Ayarlar, DB-öncelikli).
 */
export type ContactChannel = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export function ContactInfo({
  title,
  channels,
  nextTitle,
  nextBody,
}: {
  title: string;
  channels: ContactChannel[];
  nextTitle: string;
  nextBody: string;
}) {
  return (
    <div className="flex flex-col gap-14">
      <section aria-labelledby="iletisim-kanallar">
        <h2 id="iletisim-kanallar" className="text-base font-medium text-ink">
          {title}
        </h2>
        <dl className="mt-4 text-[15px]">
          {channels.map((channel) => (
            <div
              key={channel.label}
              className="grid grid-cols-[7rem_1fr] gap-x-4 border-t border-rule py-3"
            >
              <dt className="text-graphite">{channel.label}</dt>
              <dd className="min-w-0 break-words">
                <a
                  href={channel.href}
                  className="link text-ink"
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="iletisim-sonra">
        <h2 id="iletisim-sonra" className="text-base font-medium text-ink">
          {nextTitle}
        </h2>
        <p className="mt-3 max-w-[44ch] text-body text-graphite">{nextBody}</p>
      </section>
    </div>
  );
}
