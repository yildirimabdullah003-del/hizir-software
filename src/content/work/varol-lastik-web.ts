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
    "tr": "Varol Lastik'in kurumsal sitesi kendi içerik paneli olmadan çalışıyor: ürünler, kampanyalar ve stok bayi portalının yönetim panelinde tutuluyor, site fiyatsız kataloğu oradan okuyor. Ekranlar bu kataloğun yönetildiği ve bayilere açıldığı portal tarafından.",
    "en": "Varol Lastik's company website runs without a content panel of its own: products, campaigns and stock live in the dealer portal's admin, and the site reads a price-free catalogue from there. The screens show the portal side, where that catalogue is managed and opened to dealers."
  },
  "challenge": {
    "tr": "Varol Lastik'in ürünleri zaten bayi portalında yönetiliyordu; ikinci bir içerik paneli, aynı kataloğun iki yerde tutulması ve zamanla birbirinden kopması demekti. Fiyatlar bayiye özel olduğu için herkese açık sitede gösterilemezdi. Ziyaretçinin aradığı ise çoğu zaman tek bir şeydi: doğru ebat.",
    "en": "Varol Lastik already managed its products in the dealer portal; a second content panel would have meant keeping the same catalogue in two places and watching them drift apart. Prices are dealer-specific, so they could not appear on a public site. And most visitors are looking for one thing: the right tyre size."
  },
  "approach": {
    "tr": "Siteye kendi veritabanı vermedik; portala herkese açık, fiyatsız bir API (/api/genel/site, /katalog, /urun) ekledik ve site bunu 5 dakikalık önbellekle okuyor. Böylece portal admininde eklenen ürün, değişen telefon ya da adres en geç 5 dakikada siteye yansıyor. Ana sayfanın merkezine ebat aramasını koyduk: ziyaretçi 205/55 R16 yazarken taban genişliği, yanak oranı ve jant çapı altında ayrı ayrı okunuyor. Fiyat ve sipariş için her ürün sayfası doğrudan portaldaki bayi girişine yönlendiriyor; yazı ailesi ve renkler de portalla ortak. Ekranlarda görülen tarafta, yönetim panelindeki ürün listesi marka, kategori, stok, kampanya ve durum bilgisini tek tabloda topluyor; stok ekranı adetlerin satır üzerinden güncellenmesine izin veriyor. Bayi aynı ürünleri kampanya, marka, desen, araç tipi ve mevsim süzgeçleriyle görüyor; ürün detayında ebat, desen, mevsim ve üretim yılı yer alıyor.",
    "en": "We gave the site no database of its own; instead the portal exposes a public, price-free API (/api/genel/site, /katalog, /urun) that the site reads with a 5-minute cache. A product added in the portal admin, or a changed phone number or address, reaches the website within 5 minutes. Size search sits at the centre of the home page: as a visitor types 205/55 R16, section width, aspect ratio and rim diameter are spelled out underneath. For prices and ordering, every product page links straight to the portal's dealer login, and the site shares its typeface and colours with the portal. On the side shown in the screens, the admin product list brings brand, category, stock, campaign and status into one table, and the stock screen lets quantities be updated row by row. Dealers see the same products with campaign, brand, pattern, vehicle type and season filters; the product detail shows size, pattern, season and production year."
  },
  "highlights": [
    {
      "tr": "Tek içerik kaynağı: ürünler, markalar, ürün grupları ve iletişim bilgileri bayi portalının admin panelinden yönetiliyor; değişiklik en geç 5 dakikada siteye yansıyor (300 sn yeniden doğrulama).",
      "en": "One source of truth: products, brands, categories and contact details are managed in the dealer portal's admin; changes reach the site within 5 minutes (300 s revalidation)."
    },
    {
      "tr": "Kampanya işareti tek yerde: yönetim panelinde ürüne verilen kampanya, portalda 'Kampanyalı' süzgeci ve ürün kartındaki etiketle görünüyor.",
      "en": "Campaigns in one place: a campaign set on a product in the admin shows up in the portal as the 'Campaign' filter and a label on the product card."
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
    "src": "/work/varol-lastik-web/portal-cover.webp",
    "alt": {
      "tr": "Bayi portalında kampanyalı ürünler: marka, desen, araç tipi ve mevsim süzgeçleri (fiyatlar gizlendi)",
      "en": "Campaign products in the dealer portal: brand, pattern, vehicle type and season filters (prices hidden)"
    },
    "width": 1600,
    "height": 615,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/varol-lastik-web/portal-1.webp",
      "alt": {
        "tr": "Bayi portalında kampanyalı ürünler: marka, desen, araç tipi ve mevsim süzgeçleri (fiyatlar gizlendi)",
        "en": "Campaign products in the dealer portal: brand, pattern, vehicle type and season filters (prices hidden)"
      },
      "width": 1600,
      "height": 615,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/portal-2.webp",
      "alt": {
        "tr": "Ürün detayı: ebat, desen, mevsim ve üretim yılı (fiyat gizlendi)",
        "en": "Product detail: size, pattern, season and production year (price hidden)"
      },
      "width": 1600,
      "height": 625,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/portal-3.webp",
      "alt": {
        "tr": "Yönetim panelinde ürün listesi: marka, kategori, stok ve durum (fiyatlar gizlendi)",
        "en": "Product list in the admin panel: brand, category, stock and status (prices hidden)"
      },
      "width": 1600,
      "height": 666,
      "device": "desktop"
    },
    {
      "src": "/work/varol-lastik-web/portal-4.webp",
      "alt": {
        "tr": "Yönetim panelinde stok ekranı: ürün bazında mevcut adet",
        "en": "Stock screen in the admin panel: units on hand per product"
      },
      "width": 1600,
      "height": 666,
      "device": "desktop"
    }
  ],
  "order": 2,
  "featured": true,
  "published": true,
  "generatedImagery": false,
  "sampleData": false,
  "redacted": true,
  "accent": {
    "panel": "#EDE6D6",
    "dark": false
  },
  "feature": {
    "src": "/work/varol-lastik-web/portal-detail.webp",
    "alt": {
      "tr": "Ürün detay penceresi (fiyat gizlendi)",
      "en": "Product detail window (price hidden)"
    },
    "width": 820,
    "height": 440,
    "device": "desktop"
  }
};
