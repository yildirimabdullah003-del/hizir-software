import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/we-parfum/case.json (doğrulama notları orada). */
export const weParfum: WorkEntry = {
  "slug": "we-parfum",
  "kind": "studio",
  "client": "WE Eau de Parfum",
  "sector": {
    "tr": "Parfüm / niş marka",
    "en": "Fragrance / niche brand"
  },
  "year": 2026,
  "title": {
    "tr": "Bir gün olarak kurgulanan sayfa",
    "en": "A page told as one day"
  },
  "summary": {
    "tr": "Kurgusal bir eau de parfum için, sayfayı sabahtan geceye bir gün gibi kuran açık tonlu marka sitesi.",
    "en": "A light-toned brand site for a fictional eau de parfum, structured as one day from morning to night."
  },
  "challenge": {
    "tr": "Sessiz, mineral bir koku anlatan kurgusal bir marka için sayfanın da sakin kalması gerekiyordu. Notalar bir liste gibi değil, zamanla değişen bir şey olarak anlatılmalıydı. Henüz ödeme altyapısı olmadığı için satın alma adımı da dürüst kalmalıydı.",
    "en": "A fictional brand describing a quiet, mineral scent needed a page that stays calm too. The notes had to read as something that changes over time, not as a list. With no checkout yet, the purchase step also had to stay honest."
  },
  "approach": {
    "tr": "Sayfayı 06:41'den 22:40'a uzanan saatlere böldük; sağdaki saat kadranı bölümler arasında gezinmeyi sağlıyor. Kaydırma ilerlemesi tek bir CSS değişkenine (--day) yazılıyor ve sayfanın ışığı, gölgeleri bu değerle saf CSS olarak değişiyor; React yeniden render olmuyor. Bileşim oranları çubuklarla, ten üzerindeki on iki saat sürüklenebilir bir range kontrolüyle gösteriliyor. Ödeme bağlı olmadığı için 'ekle' butonu bunu açıkça söyleyip e-posta bağlantısı veriyor.",
    "en": "We split the page into hours from 06:41 to 22:40; a dial on the right navigates between them. Scroll progress is written to a single CSS variable (--day) and the page's light and shadows respond to it in pure CSS, with no React re-render. Formula shares are shown as bars, and twelve hours on skin as a draggable range control. Since no checkout is connected, the add button says so and offers an email link."
  },
  "highlights": [
    {
      "tr": "Tüm ışık efekti iki değişkene dayanıyor: kaydırmadan --day, imleçten --pointer-x/y; tek rAF, layout okuyan scroll işleyicisi yok.",
      "en": "All lighting runs on two inputs: --day from scroll and --pointer-x/y from the cursor; one rAF, no layout-reading scroll handler."
    },
    {
      "tr": "On iki saatlik eğri gerçek bir <input type=range>: klavyeyle çalışıyor, aria-valuetext her an üç katmanın yüzdesini okuyor.",
      "en": "The twelve-hour curve is a real <input type=range>: keyboard-operable, with aria-valuetext reading out all three layers' percentages."
    },
    {
      "tr": "Nesne bölümü dikey bir tablist; görsel üzerindeki işaretler içerik dosyasındaki koordinatlardan çiziliyor.",
      "en": "The object section is a vertical tablist; pins on the photograph are placed from coordinates in the content file."
    },
    {
      "tr": "Görseller bir Node betiğiyle (sharp + ffmpeg) WebP'ye, satır içi LQIP'e ve tipli bir manifeste çevriliyor; film kenar şeritleri kaynağında kırpılıyor.",
      "en": "Images are processed by a Node script (sharp + ffmpeg) into WebP, inline LQIP and a typed manifest; the film's pillarbox bars are cropped at source."
    },
    {
      "tr": "Lottie oynatıcısı ilk yüke girmiyor, dinamik import ile geliyor; reduced-motion altında film ve hareket kapanıyor.",
      "en": "The Lottie player is kept out of the first payload via dynamic import; film and motion switch off under reduced motion."
    },
    {
      "tr": "Tüm metin tek bir 'passage' dosyasında; bileşenlerde sabit kullanıcı metni yok.",
      "en": "All copy lives in a single 'passage' file; no user-facing strings are hard-coded in components."
    }
  ],
  "stack": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "CSS Modules",
    "lottie-web",
    "sharp",
    "ffmpeg-static",
    "next/font (Archivo, Instrument Sans, Geist Mono)"
  ],
  "liveUrl": null,
  "cover": {
    "src": "/work/we-parfum/cover.webp",
    "alt": {
      "tr": "WE hero: kireçtaşı üzerinde şişe, büyük WE yazısı ve 'Sessizliğin bir kokusu var'",
      "en": "WE hero: bottle on limestone, large WE wordmark and tagline"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/we-parfum/desktop-1.webp",
      "alt": {
        "tr": "WE hero: kireçtaşı üzerinde şişe, büyük WE yazısı ve 'Sessizliğin bir kokusu var'",
        "en": "WE hero: bottle on limestone, large WE wordmark and tagline"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/we-parfum/desktop-2.webp",
      "alt": {
        "tr": "'Üç saat' bölümü: Keskin ve Taş notaları görselleriyle",
        "en": "'Three hours' section: Sharp and Stone notes with imagery"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/we-parfum/desktop-3.webp",
      "alt": {
        "tr": "Bileşim oranları çubuklarla",
        "en": "Formula shares shown as bars"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/we-parfum/desktop-4.webp",
      "alt": {
        "tr": "Nesne bölümü: küre kapak detayı",
        "en": "Object section: sphere cap detail"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/we-parfum/desktop-5.webp",
      "alt": {
        "tr": "Edisyon: kutu görselleri, özellik listesi ve fiyat (kurgu içerik)",
        "en": "Edition: box imagery, spec list and price (placeholder content)"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/we-parfum/desktop-6.webp",
      "alt": {
        "tr": "Ten üzerinde on iki saat: sürüklenebilir eğri",
        "en": "Twelve hours on skin: draggable curve"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/we-parfum/mobile-1.webp",
      "alt": {
        "tr": "Mobil hero",
        "en": "Mobile hero"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/we-parfum/mobile-2.webp",
      "alt": {
        "tr": "Mobilde 'Üç saat' bölümü",
        "en": "'Three hours' section on mobile"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 6,
  "featured": true,
  "published": true,
  "generatedImagery": true,
  "sampleData": false,
  "accent": {
    "panel": "#E7E5E0",
    "dark": false
  },
  "loop": {
    "src": "/work/we-parfum/loop.mp4",
    "poster": "/work/we-parfum/loop-poster.webp",
    "width": 1280,
    "height": 800
  },
  "feature": {
    "src": "/work/we-parfum/desktop-6.webp",
    "alt": {
      "tr": "Ten üzerinde on iki saat: sürüklenebilir eğri",
      "en": "Twelve hours on skin: draggable curve"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  }
};
