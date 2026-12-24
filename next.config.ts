import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// i18n mesajlarının nereden yükleneceğini next-intl'e bildirir.
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Sadece kullanılan ikon/yardımcı modülleri paketle; import edilen
    // ama kullanılmayan kısımları bundle'dan ayıklar.
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      // v4: hizmet detay sayfaları kalktı; eski adresler tek /hizmetler sayfasına
      // kalıcı (308) yönlenir (docs/redesign-v4/DESIGN.md "Bilgi mimarisi").
      {
        source: "/:locale(tr|en)/hizmetler/:slug",
        destination: "/:locale/hizmetler",
        permanent: true,
      },
      // Eski panel bölümleri (v4 sitesinde karşılıkları yok) panel ana sayfasına gider.
      {
        source: "/admin/:old(home|pages|pricing|showcase)/:rest*",
        destination: "/admin",
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
