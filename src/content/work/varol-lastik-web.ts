import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/varol-lastik-web/case.json (doğrulama notları orada). */
export const varolLastikWeb: WorkEntry = {
  "slug": "varol-lastik-web",
  "kind": "client",
  "client": "Varol Lastik",
  "sector": {
    "tr": "Lastik tedarik ve bayi ağı",
    "en": "Tyre wholesale and dealer network"
  },
  "year": 2026,
  "title": {
    "tr": "Portala bağlı kurumsal site",
    "en": "A portal-driven company site"
  },
  "summary": {
    "tr": "Varol Lastik'in kurumsal sitesi; ürün, marka ve iletişim bilgilerini ayrı bir panelden değil, doğrudan bayi portalından okuyan fiyatsız bir katalog.",
    "en": "Varol Lastik's company website: a price-free catalogue that reads products, brands and contact details straight from the dealer portal instead of a separate CMS."
  },
  "challenge": {
    "tr": "Varol Lastik'in ürünleri zaten bayi portalında yönetiliyordu; ikinci bir içerik paneli, aynı kataloğun iki yerde tutulması ve zamanla birbirinden kopması demekti. Fiyatlar bayiye özel olduğu için herkese açık sitede gösterilemezdi. Ziyaretçinin aradığı ise çoğu zaman tek bir şeydi: doğru ebat.",
    "en": "Varol Lastik already managed its products in the dealer portal; a second content panel would have meant keeping the same catalogue in two places and watching them drift apart. Prices are dealer-specific, so they could not appear on a public site. And most visitors are looking for one thing: the right tyre size."
  },
  "approach": {
    "tr": "Siteye kendi veritabanı vermedik; portala herkese açık, fiyatsız bir API (/api/genel/site, /katalog, /urun) ekledik ve site bunu 5 dakikalık önbellekle okuyor. Böylece portal admininde eklenen ürün, değişen telefon ya da adres en geç 5 dakikada siteye yansıyor. Ana sayfanın merkezine ebat aramasını koyduk: ziyaretçi 205/55 R16 yazarken taban genişliği, yanak oranı ve jant çapı altında ayrı ayrı okunuyor. Fiyat ve sipariş için her ürün sayfası doğrudan portaldaki bayi girişine yönlendiriyor; yazı ailesi ve renkler de portalla ortak.",
    "en": "We gave the site no database of its own; instead the portal exposes a public, price-free API (/api/genel/site, /katalog, /urun) that the site reads with a 5-minute cache. A product added in the portal admin, or a changed phone number or address, reaches the website within 5 minutes. Size search sits at the centre of the home page: as a visitor types 205/55 R16, section width, aspect ratio and rim diameter are spelled out underneath. For prices and ordering, every product page links straight to the portal's dealer login, and the site shares its typeface and colours with the portal."
  },
  "highlights": [
    {
      "tr": "Tek içerik kaynağı: ürünler, markalar, ürün grupları ve iletişim bilgileri bayi portalının admin panelinden yönetiliyor; değişiklik en geç 5 dakikada siteye yansıyor (300 sn yeniden doğrulama).",
      "en": "One source of truth: products, brands, categories and contact details are managed in the dealer portal's admin; changes reach the site within 5 minutes (300 s revalidation)."
    },
    {
      "tr": "Portal kapalıysa site çökmüyor: boş katalogla açılıyor ve 'şu an listelenemiyor' mesajı gösteriyor.",
      "en": "If the portal is down the site does not break: it opens with an empty catalogue and a clear 'cannot be listed right now' message."
    },
    {
      "tr": "Ebat okuma: yazılan ebat anında taban genişliği (mm), yanak oranı (%) ve jant çapına (inç) ayrılıyor; arama 2055516 ya da 205 55 16 gibi yazımları da tanıyor.",
      "en": "Size reader: the typed size is split live into section width (mm), aspect ratio (%) and rim diameter (in); search also accepts forms like 2055516 or 205 55 16."
    },
    {
      "tr": "Süzgeçli katalog: ürün grubu, marka, desen ve portalda tanımlanan ek özellikler; seçili süzgeçler tek tıkla kaldırılabilen çipler olarak görünüyor, tüm durum adres çubuğunda.",
      "en": "Faceted catalogue: category, brand, tread pattern and any extra attributes defined in the portal; active filters appear as removable chips and the whole state lives in the URL."
    },
    {
      "tr": "Fiyatsız katalog, sipariş portalda: her ürün sayfasında bayi girişi ve ürün adıyla önceden doldurulmuş WhatsApp mesajı.",
      "en": "Price-free catalogue, ordering in the portal: each product page offers dealer login and a WhatsApp message prefilled with the product name."
    },
    {
      "tr": "Next.js 16 ile sunucu tarafında render; güvenlik başlıkları, sitemap/robots ve ürün görselleri için WebP çıktı.",
      "en": "Server-rendered with Next.js 16; security headers, sitemap/robots and WebP output for product images."
    }
  ],
  "stack": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "lucide-react"
  ],
  "liveUrl": null,
  "cover": {
    "src": "/work/varol-lastik-web/cover.webp",
    "alt": {
      "tr": "Varol Lastik ana sayfası: ebat araması ve yazılan ebadın parçalara ayrılmış hali",
      "en": "Varol Lastik home page: size search with the typed size broken into its parts"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/varol-lastik-web/desktop-1.webp",
      "alt": {
        "tr": "Varol Lastik ana sayfası: ebat araması ve yazılan ebadın parçalara ayrılmış hali",
        "en": "Varol Lastik home page: size search with the typed size broken into its parts"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/desktop-2.webp",
      "alt": {
        "tr": "Ürün kataloğu: ürün grubu, marka, mevsim ve jant süzgeçleri ile ürün kartları (örnek katalog, çizim ürün görselleri)",
        "en": "Product catalogue: category, brand, season and rim filters next to product cards (sample catalogue, drawn product images)"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/desktop-3.webp",
      "alt": {
        "tr": "Ürün detay sayfası: teknik özellikler tablosu ve bayi girişi yönlendirmesi",
        "en": "Product page: spec table and a link to dealer login"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/desktop-4.webp",
      "alt": {
        "tr": "Ana sayfada markalar ve bayi portalı bölümü",
        "en": "Home page brands strip and dealer portal section"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/mobile-1.webp",
      "alt": {
        "tr": "Mobil ana sayfa: ebat araması",
        "en": "Mobile home page: size search"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/varol-lastik-web/mobile-2.webp",
      "alt": {
        "tr": "Mobilde 2055516 aramasının sonuçları",
        "en": "Mobile results for the search 2055516"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 2,
  "featured": true,
  "published": true,
  "generatedImagery": false,
  "sampleData": true,
  "accent": {
    "panel": "#EDE6D6",
    "dark": false
  },
  "feature": {
    "src": "/work/varol-lastik-web/mobile-2.webp",
    "alt": {
      "tr": "Mobilde 2055516 aramasının sonuçları",
      "en": "Mobile results for the search 2055516"
    },
    "width": 780,
    "height": 1688,
    "device": "mobile"
  }
};
