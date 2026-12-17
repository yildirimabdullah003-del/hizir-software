import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/hizir-parfum/case.json (doğrulama notları orada). */
export const hizirParfum: WorkEntry = {
  "slug": "hizir-parfum",
  "kind": "studio",
  "client": "HIZIR Extrait de Parfum",
  "sector": {
    "tr": "Parfüm / lüks tüketim",
    "en": "Fragrance / luxury goods"
  },
  "year": 2026,
  "title": {
    "tr": "Tek ürünlük lansman sitesi",
    "en": "A single-product launch site"
  },
  "summary": {
    "tr": "500 şişelik numaralı bir extrait için kurgulanmış, ön sipariş listesine yönlendiren tek sayfalık lansman sitesi.",
    "en": "A one-page launch site for a numbered 500-bottle extrait, built to lead visitors to a pre-order list."
  },
  "challenge": {
    "tr": "Henüz satılmayan, tek bir ürünü olan bir parfüm markası için güven veren bir sayfa gerekiyordu. Ziyaretçi kokuyu deneyemiyor; notaları, kalıcılığı ve fiyatın gerekçesini sayfadan anlamalı. Ağır bir lansman filmi de ilk açılışı yavaşlatmamalıydı.",
    "en": "A fragrance house with one unreleased product needed a page that earns trust. Visitors cannot smell it, so the notes, longevity and the reason for the price have to come across on screen. A heavy launch film also could not be allowed to slow the first paint."
  },
  "approach": {
    "tr": "Sayfayı her biri tek bir işi olan on bir bölüme ayırdık: ürün, manifesto, nota piramidi, on iki saatlik iz grafiği, zanaat, şişe, kullanım, edisyon ve kayıt. Görsel dil tek bir vurgu rengine (antika altın) ve Bodoni Moda + Jost ikilisine indirildi. Animasyon kütüphanesi kullanmadık; girişler tek bir IntersectionObserver, kaydırma efektleri tek bir scroll dinleyicisi ve rAF ile çalışıyor. Tüm metin ve fiyatlar tek bir içerik dosyasında tutuldu.",
    "en": "We split the page into eleven sections with one job each: product, manifesto, note pyramid, a twelve-hour sillage chart, craft, bottle, ritual, edition and signup. The visual language was reduced to one accent colour (antique gold) and a Bodoni Moda + Jost pairing. No animation library: reveals run on one IntersectionObserver, scroll effects on one passive listener and one rAF. All copy and prices live in a single content file."
  },
  "highlights": [
    {
      "tr": "Hero filmi sayfa boşa çıkana kadar indirilmiyor; Save-Data, 2G ve reduced-motion altında hiç indirilmiyor. README'deki yerel ölçüm: LCP 332 ms, CLS 0.",
      "en": "The hero film is only fetched once the page is idle, and never under Save-Data, 2G or reduced motion. Local measurement in the README: LCP 332 ms, CLS 0."
    },
    {
      "tr": "Tek yönlü çekim ffmpeg ile çapraz geçişle 13,74 sn'lik dikişsiz döngüye çevrildi; iki çözünürlükte (4,9 MB / 2,4 MB) sunuluyor.",
      "en": "A one-directional shot was cross-faded with ffmpeg into a seamless 13.74 s loop, served in two renditions (4.9 MB / 2.4 MB)."
    },
    {
      "tr": "Nota piramidi ok tuşlarıyla gezilen gerçek bir tablist; şişe detay noktaları gerçek butonlar ve aynı bilgi düz metin olarak da var.",
      "en": "The note pyramid is a real tablist navigable with arrow keys; bottle hotspots are real buttons, with the same content repeated as plain text."
    },
    {
      "tr": "Sağ kenarda okudukça dolan 1 px'lik 'sillage ipliği' bulunulan bölümü adıyla gösteriyor (yalnızca ≥1280 px).",
      "en": "A 1 px 'sillage thread' on the right edge fills as you read and names the current section (≥1280 px only)."
    },
    {
      "tr": "Ön sipariş kaydı için doğrulama ve hata sözleşmesi hazır bir API rotası (422/400 yanıtları); e-posta sağlayıcısı bağlanmayı bekliyor.",
      "en": "A pre-order signup API route with validation and an error contract (422/400 responses); the email provider is not yet connected."
    },
    {
      "tr": "Product/Offer JSON-LD, sitemap, robots ve OG görseli kodla üretiliyor.",
      "en": "Product/Offer JSON-LD, sitemap, robots and the OG image are generated in code."
    }
  ],
  "stack": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Lenis",
    "next/font (Bodoni Moda, Jost)"
  ],
  "liveUrl": null,
  "cover": {
    "src": "/work/hizir-parfum/cover.webp",
    "alt": {
      "tr": "HIZIR hero: siyah zemin, altın vurgulu 'Görünmez ama unutulmaz' başlığı ve dumanlı şişe filmi",
      "en": "HIZIR hero: dark ground, gold-accented headline and the smoky bottle film"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/hizir-parfum/desktop-1.webp",
      "alt": {
        "tr": "HIZIR hero: siyah zemin, altın vurgulu 'Görünmez ama unutulmaz' başlığı ve dumanlı şişe filmi",
        "en": "HIZIR hero: dark ground, gold-accented headline and the smoky bottle film"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/hizir-parfum/desktop-2.webp",
      "alt": {
        "tr": "Nota piramidi: Açılış, Kalp ve Dip sekmeleri",
        "en": "Note pyramid with Opening, Heart and Base tabs"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/hizir-parfum/desktop-3.webp",
      "alt": {
        "tr": "On iki saatlik iz grafiği ve konsantrasyon, projeksiyon, kalıcılık değerleri",
        "en": "Twelve-hour sillage chart with concentration, projection and longevity figures"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/hizir-parfum/desktop-4.webp",
      "alt": {
        "tr": "Şişe bölümü: ürün görseli ve dört detay notu",
        "en": "Bottle section: product image with four detail notes"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/hizir-parfum/desktop-5.webp",
      "alt": {
        "tr": "Edisyon: üç boy ve ön sipariş butonları",
        "en": "Edition: three sizes with pre-order buttons"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/hizir-parfum/mobile-1.webp",
      "alt": {
        "tr": "Mobil hero",
        "en": "Mobile hero"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/hizir-parfum/mobile-2.webp",
      "alt": {
        "tr": "Mobilde nota piramidi",
        "en": "Note pyramid on mobile"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 5,
  "featured": false,
  "published": true,
  "generatedImagery": true,
  "sampleData": false
};
