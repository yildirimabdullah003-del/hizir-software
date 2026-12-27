import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/nadide-sac-atolyesi/case.json (doğrulama notları orada). */
export const nadideSacAtolyesi: WorkEntry = {
  "slug": "nadide-sac-atolyesi",
  "kind": "studio",
  "client": "NADİDE Saç Atölyesi",
  "sector": {
    "tr": "Kuaför / güzellik salonu",
    "en": "Hair salon"
  },
  "year": 2026,
  "title": {
    "tr": "Şeffaf bir kuaför sitesi",
    "en": "A hair salon that shows its work"
  },
  "summary": {
    "tr": "Kurgusal bir saç atölyesi için, süreyi, seans sayısını ve fiyat aralığını işe başlamadan gösteren tek sayfalık bir site.",
    "en": "A one-page site for a fictional hair studio that states duration, number of sessions and price range before any work begins."
  },
  "challenge": {
    "tr": "Kuaför siteleri genelde aynı şeyi söyler ve ustalığı göstermez; ziyaretçinin asıl sorusu olan \"bu renge çıkabilir miyim, kaç seans sürer, ne kadar tutar\" cevapsız kalır. Randevu sistemi olmayan bir salonda sitenin, müşteriyi WhatsApp'a hazırlıklı göndermesi gerekiyordu.",
    "en": "Salon websites tend to say the same things and rarely show craft; the visitor's real question — can I get to this colour, how many sessions, what will it cost — goes unanswered. For a salon with no booking system, the site had to send people to WhatsApp already informed."
  },
  "approach": {
    "tr": "Önce bir sanat yönetimi belgesi yazıldı ve palet, kuaförlüğün 1–10 seviye skalasından türetildi; aynı skala sitedeki renk hesaplayıcısının arayüzü oldu. Her önce/sonra fotoğrafının altına süre, seans, bakım aralığı ve fiyat aralığını gösteren bir künye kondu. Renk hesaplayıcı mevcut ve hedef seviyeye göre seans sayısını söylüyor ve gerektiğinde \"tek seansta yapılmaz\" diyor; sonucu hazır mesajla WhatsApp'a aktarıyor. Tüm içerik tek bir veri dosyasından üretiliyor, böylece ileride yönetim paneline taşınabilir.",
    "en": "We started with an art direction document and derived the palette from the hairdresser's 1–10 level scale; the same scale became the interface of the site's colour calculator. Every before/after photo carries a record of duration, sessions, maintenance interval and price range. The calculator returns a session count from current and target level, says \"not in one sitting\" when needed, and hands the result to WhatsApp as a prefilled message. All content renders from a single data file so it can later move behind an admin panel."
  },
  "highlights": [
    {
      "tr": "Renk hesaplayıcı: başlangıç/hedef seviye ve \"daha önce boyandı\" seçimine göre seans sayısı, süre ve risk değerlendirmesi; gerçek radyo grupları ile klavye erişimi.",
      "en": "Colour calculator: session count, duration and risk from start/target level and a \"previously dyed\" toggle; built on real radio groups for keyboard access."
    },
    {
      "tr": "Önce/sonra karşılaştırması görünmez bir input[type=range] üzerine kurulu; dokunma, klavye ve ekran okuyucu desteği yerleşik.",
      "en": "Before/after slider built on a hidden input[type=range], so touch, keyboard and screen-reader support come built in."
    },
    {
      "tr": "Palet kontrastı iki yüzeyde (kâğıt ve kart) ayrı ayrı ölçüldü; 4.5:1'i geçmeyen ikincil metin rengi koyulaştırıldı.",
      "en": "Palette contrast measured separately on both surfaces (paper and card); the secondary text colour was darkened until it cleared 4.5:1 on both."
    },
    {
      "tr": "Sıfır dış bağımlılık: fontlar (Fraunces, Inter Tight, JetBrains Mono), görseller ve video yerelde; kütüphane kullanılmadı.",
      "en": "Zero external dependencies: fonts (Fraunces, Inter Tight, JetBrains Mono), images and video are self-hosted; no libraries."
    },
    {
      "tr": "Tüm kaydırma katmanları tek bir döngüden okuyor; ?flat ve prefers-reduced-motion durumunda animasyonsuz, düz bir belge açılıyor.",
      "en": "All scroll-linked layers read from a single loop; ?flat and prefers-reduced-motion open a static, motion-free document."
    },
    {
      "tr": "İçerik, fiyatlar ve çalışma saatleri tek bir veri dosyasından üretiliyor; \"şu an açık\" durumu ve schema.org verisi de buradan geliyor.",
      "en": "Content, prices and opening hours all render from one data file, which also drives the \"open now\" status and the schema.org markup."
    }
  ],
  "stack": [
    "HTML",
    "CSS",
    "JavaScript (ES modules)",
    "Canvas 2D",
    "SVG",
    "Node.js (static server)"
  ],
  "liveUrl": null,
  "cover": {
    "src": "/work/nadide-sac-atolyesi/cover.webp",
    "alt": {
      "tr": "NADİDE ana sayfa girişi: saç videosu üzerinde \"Ne olacağını baştan bilirsiniz\" başlığı",
      "en": "NADİDE homepage hero: the headline \"You know what will happen up front\" over hair footage"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/nadide-sac-atolyesi/desktop-1.webp",
      "alt": {
        "tr": "NADİDE ana sayfa girişi: saç videosu üzerinde \"Ne olacağını baştan bilirsiniz\" başlığı",
        "en": "NADİDE homepage hero: the headline \"You know what will happen up front\" over hair footage"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/nadide-sac-atolyesi/desktop-2.webp",
      "alt": {
        "tr": "Önce/sonra karşılaştırma kartları ve altlarındaki teknik künyeler",
        "en": "Before/after comparison cards with their technical records below"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/nadide-sac-atolyesi/desktop-3.webp",
      "alt": {
        "tr": "Renk hesaplayıcı: seviye 3'ten 8'e, boyalı saç için 3 seans sonucu",
        "en": "Colour calculator: level 3 to 8 on dyed hair returns three sessions"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/nadide-sac-atolyesi/desktop-4.webp",
      "alt": {
        "tr": "Saç tipi seçimi: dört tip çizimle yan yana, seçilen tipin bakım notları",
        "en": "Hair type picker: four drawn types side by side with care notes for the selected one"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/nadide-sac-atolyesi/desktop-5.webp",
      "alt": {
        "tr": "Sanat yönetimi belgesi: saç seviye skalasından türetilen palet ve ölçülmüş kontrast oranları",
        "en": "Art direction document: palette derived from the hair level scale, with measured contrast ratios"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/nadide-sac-atolyesi/mobile-1.webp",
      "alt": {
        "tr": "Mobilde giriş bölümü",
        "en": "Hero section on mobile"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/nadide-sac-atolyesi/mobile-2.webp",
      "alt": {
        "tr": "Mobilde önce/sonra kaydırıcısı ve dönüşüm künyesi",
        "en": "Before/after slider and transformation record on mobile"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 5,
  "featured": true,
  "published": true,
  "generatedImagery": false,
  "sampleData": false,
  "accent": {
    "panel": "#EFE6DC",
    "dark": false
  },
  "loop": {
    "src": "/work/nadide-sac-atolyesi/loop.mp4",
    "poster": "/work/nadide-sac-atolyesi/loop-poster.webp",
    "width": 1280,
    "height": 800
  },
  "feature": {
    "src": "/work/nadide-sac-atolyesi/desktop-3.webp",
    "alt": {
      "tr": "Renk hesaplayıcı: seviye 3'ten 8'e, boyalı saç için 3 seans sonucu",
      "en": "Colour calculator: level 3 to 8 on dyed hair returns three sessions"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  }
};
