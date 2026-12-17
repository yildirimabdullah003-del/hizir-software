import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

/**
 * v4 (2026-12) site metinleri ayrı dosyalarda tutulur ve `v4.<ad>` altında
 * birleştirilir: messages/v4/<locale>/<ad>.json. Eski anahtarlar (home.*,
 * pricing, serviceDetails ...) admin form varsayılanları için yerinde kalır.
 */
const V4_NAMESPACES = ["common", "home", "work", "pages"] as const;

/**
 * Her istek için aktif dile ait çeviri dosyasını yükler.
 * next.config.ts içindeki createNextIntlPlugin bu dosyayı işaret eder.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const [base, ...v4Parts] = await Promise.all([
    import(`../../messages/${locale}.json`).then((m) => m.default),
    ...V4_NAMESPACES.map((name) =>
      import(`../../messages/v4/${locale}/${name}.json`).then((m) => m.default)
    ),
  ]);

  const v4 = Object.fromEntries(
    V4_NAMESPACES.map((name, i) => [name, v4Parts[i]])
  );

  return {
    locale,
    messages: { ...base, v4 },
  };
});
