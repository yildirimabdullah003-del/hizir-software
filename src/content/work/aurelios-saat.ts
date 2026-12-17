import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/aurelios-saat/case.json (doğrulama notları orada). */
export const aureliosSaat: WorkEntry = {
  "slug": "aurelios-saat",
  "kind": "studio",
  "client": "AURELIOS",
  "sector": {
    "tr": "Saat / lüks ürün",
    "en": "Watchmaking / luxury goods"
  },
  "year": 2026,
  "title": {
    "tr": "Kaydırmayla ilerleyen saat filmi",
    "en": "A scroll-driven watch film"
  },
  "summary": {
    "tr": "Kurgusal bir saat markası için hazırladığımız, kaydırmanın kamerayı sürdüğü tek sahnelik bir web deneyimi.",
    "en": "A single-scene web piece for a fictional watch brand, where scrolling drives the camera."
  },
  "challenge": {
    "tr": "Bir saatin hikâyesini bölümlere ayrılmış klasik bir ürün sayfası yerine kesintisiz tek bir sahne olarak anlatmak istedik. Kaydırmaya bağlı video ancak arama (seek) hızlıysa akıcı görünür; ham videolarda anahtar kareler seyrek olduğu için bir kareye atlamak yavaştı.",
    "en": "We wanted to tell a watch's story as one continuous scene rather than a sectioned product page. Scroll-linked video only feels smooth when seeking is fast, and the raw clips had sparse keyframes, so jumping to a frame was slow."
  },
  "approach": {
    "tr": "Kaydırma tek bir sayı üretir; üç film, bir fotoğraf serisi ve canvas çizimi bu sayıyı okuyup on iki an boyunca kadrajı birbirine devreder. Gerçek zamanlı 3B model yerine mekanizmayı kendi yazdığımız perspektif hesabıyla 2B canvas üzerinde çizgi işi olarak çizdik; dişliler diş sayılarına göre birbirine geçiyor. Videoları sık anahtar kareyle (GOP 6) yeniden kodladık ve her videoyu yalnızca ekrandayken sürdük. Telefonda film bir sinema penceresine oturuyor; hareket azaltma tercihi olanlara düz bir belge sunuluyor.",
    "en": "Scrolling produces a single number; three films, a photo series and a canvas drawing read it and hand the frame to one another across twelve moments. Instead of a real-time 3D model, the movement is drawn as line work on a 2D canvas with our own perspective projection, with gears meshing by tooth count. We re-encoded the videos with frequent keyframes (GOP 6) and only drive a reel while it is on screen. On phones the film sits in a cinema window; visitors who prefer reduced motion get a plain document instead."
  },
  "highlights": [
    {
      "tr": "Tek zamanlama tablosu: toplam 20,8 ekran boyu kaydırma, on iki an; yukarı kaydırmak ayrışan mekanizmayı yeniden birleştiriyor.",
      "en": "One timing table: 20.8 screens of scroll, twelve moments; scrolling back up reassembles the exploded movement."
    },
    {
      "tr": "Üç H.264 video GOP 6 ile yeniden kodlandı (10 saniyede 40 anahtar kare); bir kareye atlarken en fazla birkaç karenin çözülmesi gerekiyor.",
      "en": "Three H.264 videos re-encoded at GOP 6 (40 keyframes in 10 s), so a seek only has to decode a few frames."
    },
    {
      "tr": "Mekanizma canvas'ta çiziliyor: involüt profilli dişliler, dakikada bir tur atan kafes, 28.800 A/s ile 4 Hz salınan balans.",
      "en": "The movement is drawn on canvas: involute-profile gears, a cage turning once a minute, and a balance at 28,800 vph (4 Hz)."
    },
    {
      "tr": "Ses dosyası yok: sesler Web Audio ile tarayıcıda üretiliyor.",
      "en": "No audio files: sound is generated in the browser with Web Audio."
    },
    {
      "tr": "Derleme adımı ve bağımlılık kurulumu yok; fontlar, Lenis ve görseller yerelde, sayfa internetsiz açılıyor.",
      "en": "No build step or dependency install; fonts, Lenis and images are local, so the page opens offline."
    },
    {
      "tr": "Erişilebilirlik: prefers-reduced-motion ve noscript için düz belge, klavyeyle gezinme.",
      "en": "Accessibility: a plain document for prefers-reduced-motion and noscript, plus keyboard navigation."
    }
  ],
  "stack": [
    "HTML",
    "CSS",
    "JavaScript (ES modules)",
    "Canvas 2D",
    "Web Audio API",
    "Lenis",
    "Node.js (static server)",
    "FFmpeg / H.264"
  ],
  "liveUrl": null,
  "cover": {
    "src": "/work/aurelios-saat/cover.webp",
    "alt": {
      "tr": "Ayrışma anı: saatin katmanları kaydırmayla dikey olarak ayrılıyor",
      "en": "The exploded moment: the watch's layers separate vertically as you scroll"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/aurelios-saat/desktop-1.webp",
      "alt": {
        "tr": "Açılış: siyah kadranlı altın saat ve 'Zaman ölçülmez. Taşınır.' başlığı",
        "en": "Opening: a gold watch with a black dial and the line 'Time is not measured. It is carried.'"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/aurelios-saat/desktop-2.webp",
      "alt": {
        "tr": "Ayrışma anı: saatin katmanları kaydırmayla dikey olarak ayrılıyor",
        "en": "The exploded moment: the watch's layers separate vertically as you scroll"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/aurelios-saat/desktop-3.webp",
      "alt": {
        "tr": "Mekanizma: dişliler ve yakut taşların makro planı",
        "en": "The movement: a macro shot of gears and ruby jewels"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/aurelios-saat/desktop-4.webp",
      "alt": {
        "tr": "Röntgen: mekanizmanın canvas üzerinde altın çizgilerle çizimi",
        "en": "X-ray: the movement drawn in gold line work on canvas"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/aurelios-saat/desktop-5.webp",
      "alt": {
        "tr": "Étoile: ürün fotoğrafı ve künye bilgileri",
        "en": "Étoile: product photograph with its specifications"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/aurelios-saat/mobile-1.webp",
      "alt": {
        "tr": "Telefonda açılış: film dikey bir sinema penceresinde",
        "en": "Opening on a phone: the film sits in a vertical cinema window"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/aurelios-saat/mobile-2.webp",
      "alt": {
        "tr": "Telefonda ayrışma: parça etiketleri katmanlara bağlı",
        "en": "Exploded view on a phone: part labels attached to each layer"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 6,
  "featured": false,
  "published": true,
  "generatedImagery": true,
  "sampleData": false,
  "accent": {
    "panel": "#2A2118",
    "dark": true
  },
  "loop": {
    "src": "/work/aurelios-saat/loop.mp4",
    "poster": "/work/aurelios-saat/loop-poster.webp",
    "width": 1280,
    "height": 800
  },
  "feature": {
    "src": "/work/aurelios-saat/desktop-4.webp",
    "alt": {
      "tr": "Röntgen: mekanizmanın canvas üzerinde altın çizgilerle çizimi",
      "en": "X-ray: the movement drawn in gold line work on canvas"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  }
};
