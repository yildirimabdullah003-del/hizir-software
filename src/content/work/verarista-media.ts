import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/verarista-media/case.json (doğrulama notları orada). */
export const veraristaMedia: WorkEntry = {
  "slug": "verarista-media",
  "kind": "studio",
  "client": "Verarista Media (yeniden tasarım önerisi)",
  "sector": {
    "tr": "Dijital ajans",
    "en": "Digital agency"
  },
  "year": 2026,
  "title": {
    "tr": "Verarista Media yeniden tasarım önerisi",
    "en": "Verarista Media redesign proposal"
  },
  "summary": {
    "tr": "Antalya ve Kayseri'de çalışan bir dijital ajansın mevcut sitesi için kendi inisiyatifimizle hazırladığımız, yayına alınmamış bir yeniden tasarım önerisi.",
    "en": "An unsolicited, unpublished redesign proposal we prepared for the existing website of a digital agency based in Antalya and Kayseri."
  },
  "challenge": {
    "tr": "Mevcut site ağır açılıyordu, sayfa başlıkları ve link önizlemeleri eksikti, sitedeki rakamlar kendi içinde çelişiyordu. Yeni sürümün hem daha hızlı hem daha tutarlı olması, ama aynı zamanda markaya özgü bir görsel fikir taşıması gerekiyordu.",
    "en": "The existing site was slow to load, lacked page titles and link previews, and its figures contradicted each other. The new version had to be faster and more consistent while carrying a visual idea that belongs to the brand."
  },
  "approach": {
    "tr": "Fikri markanın adından çıkardık: \"arista\" bir prizmanın kenarı demek; tek ışık girer, altı renk çıkar, altı hizmet. Prizmayı Blender'da altı farklı kırılma indisli camla modelleyip 120 derecelik kusursuz döngü yapan bir video olarak render ettik; sitedeki hizmet renkleri ve λ/n değerleri aynı tablodan geliyor. Paleti mevcut logodan örnekledik, açık ve koyu tema için prizmayı ayrı ayrı render ettik. Eski sitenin tüm adreslerini yeni yapıya kalıcı yönlendirmeyle bağladık ve sayfa başına başlık, açıklama ve önizleme görseli ekledik.",
    "en": "The idea came from the brand name: \"arista\" means the edge of a prism; one light goes in, six colours come out, six services. We modelled the prism in Blender with six glass layers at different refractive indices and rendered it as a video that loops seamlessly over a 120-degree turn; the service colours and λ/n labels on the site come from the same table. The palette was sampled from the existing logo, and the prism was rendered separately for the light and dark themes. Every legacy URL was mapped to the new structure with permanent redirects, and each page got its own title, description and preview image."
  },
  "highlights": [
    {
      "tr": "Blender/Cycles ile render edilmiş prizma: altı ayrı Glass BSDF, her biri bir hizmetin kırılma indisiyle; 120°'lik dönüş tam döngü olduğu için video dikişsiz başa sarıyor.",
      "en": "Prism rendered in Blender/Cycles: six separate Glass BSDFs, each with one service's refractive index; a 120° turn is a full cycle, so the video loops without a seam."
    },
    {
      "tr": "Eski siteye göre (README ölçümü, mobil) sayfa ağırlığı 2.287 KB'tan 1.592 KB'a, istek sayısı 72'den 31'e indi; video hariç sayfa 430 KB.",
      "en": "Compared with the old site (README measurement, mobile), page weight dropped from 2,287 KB to 1,592 KB and requests from 72 to 31; without the video the page is 430 KB."
    },
    {
      "tr": "Tüm sayfa hareketi tek bir requestAnimationFrame döngüsünden sürülüyor; yalnızca transform, opacity ve bir CSS değişkeni yazılıyor.",
      "en": "All motion on the page runs from a single requestAnimationFrame loop that writes only transform, opacity and one CSS variable."
    },
    {
      "tr": "Hero metninin kontrastı video kareleri üzerinden ölçüldü; başlık, gövde ve etiketler her iki temada WCAG AA (4,5:1) üstünde.",
      "en": "Hero text contrast was measured against the video frames themselves; heading, body and labels clear WCAG AA (4.5:1) in both themes."
    },
    {
      "tr": "Eski sitenin 21 adresi next.config içinde 308 kalıcı yönlendirmeyle yeni sayfalara bağlandı; sıkı bir CSP (default-src 'self') ve sayfa başına Open Graph görseli eklendi.",
      "en": "21 legacy URLs are mapped to the new pages with 308 permanent redirects in next.config; a strict CSP (default-src 'self') and per-page Open Graph images were added."
    },
    {
      "tr": "Gömülü Google Haritası yerine OpenStreetMap döşemelerinden bir kez üretilen, temaya göre renklenen statik ofis haritaları; çerez yok, ek JS yok.",
      "en": "Instead of an embedded Google Map, static office maps generated once from OpenStreetMap tiles and tinted per theme; no cookies, no extra JS."
    }
  ],
  "stack": [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Blender (Cycles)",
    "sharp"
  ],
  "liveUrl": null,
  "cover": {
    "src": "/work/verarista-media/cover.webp",
    "alt": {
      "tr": "Ana sayfa: koyu zeminde dönen cam prizma ve sağdan çıkan spektrum, solda başlık",
      "en": "Home page: a rotating glass prism on a dark background with the spectrum exiting right, headline on the left"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/verarista-media/desktop-1.webp",
      "alt": {
        "tr": "Ana sayfa: koyu zeminde dönen cam prizma ve sağdan çıkan spektrum, solda başlık",
        "en": "Home page: a rotating glass prism on a dark background with the spectrum exiting right, headline on the left"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/verarista-media/desktop-2.webp",
      "alt": {
        "tr": "\"Neden prizma\" bölümü: prizmanın yakın kadrajı, isim fikri ve altı dalga boyu etiketi",
        "en": "\"Why a prism\" section: close crop of the prism, the naming idea and six wavelength labels"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/verarista-media/desktop-3.webp",
      "alt": {
        "tr": "Hizmetler sayfası: her biri kendi dalga boyu rengini taşıyan altı hizmet kartı",
        "en": "Services page: six service cards, each carrying its own wavelength colour"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/verarista-media/desktop-4.webp",
      "alt": {
        "tr": "İletişim sayfası: brief formu ve doldurdukça oluşan hazır mesaj önizlemesi",
        "en": "Contact page: brief form with a live preview of the message it composes"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/verarista-media/desktop-5.webp",
      "alt": {
        "tr": "İşler sayfası başlığı ve ajansın kendi portföyündeki proje kartları",
        "en": "Work page header and project cards from the agency's own portfolio"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/verarista-media/mobile-1.webp",
      "alt": {
        "tr": "Mobil ana sayfa: dikey prizma videosu üzerinde başlık ve altı hizmet etiketi",
        "en": "Mobile home page: headline and six service labels over the vertical prism video"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/verarista-media/mobile-2.webp",
      "alt": {
        "tr": "Mobil hizmetler: dalga boyu ve kırılma indisi etiketli hizmet kartları",
        "en": "Mobile services: service cards labelled with wavelength and refractive index"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 8,
  "featured": false,
  "published": false,
  "generatedImagery": false,
  "sampleData": false,
  "accent": {
    "panel": "#ECECEA",
    "dark": false
  }
};
