import type { Localized } from "@/content/work/types";

/**
 * Proje ekranları dışındaki bölümlerin fotoğrafları (v4.1). Hepsi Unsplash'ten,
 * Unsplash Lisansı ile (ücretsiz, ticari kullanım serbest, atıf zorunlu değil;
 * yine de kaynak burada ve docs/redesign-v4/PHOTO-CREDITS.md'de tutulur).
 * Unsplash+ (ücretli) fotoğraf kullanılmadı. Dosyalar public/photos/ altında,
 * 1600px genişlikte webp, doygunluk %90'a çekildi (sitenin sakin paletine uysun).
 * Kural: her fotoğraf sitede yalnızca bir kez kullanılır.
 */
export interface SitePhoto {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  credit: { name: string; profile: string; source: string };
}

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`;

export const photos = {
  paletteVases: {
    src: "/photos/palette-vases.webp",
    width: 1600,
    height: 1070,
    alt: {
      tr: "Ahşap rafta yan yana duran yeşil, şeftali ve mavi tonlarında üç seramik vazo",
      en: "Three ceramic vases in green, peach and blue on a wooden shelf",
    },
    credit: { name: "Declan Sun", profile: "https://unsplash.com/@declansun", source: unsplash("q0EiejULK8Y") },
  },
  serviceWeb: {
    src: "/photos/service-web.webp",
    width: 1600,
    height: 1066,
    alt: {
      tr: "Sade bir odada ahşap tezgâhın üzerinde açık dizüstü bilgisayar ve küçük bir bitki",
      en: "An open laptop and a small plant on a wooden sideboard in a plain room",
    },
    credit: { name: "Kari Shea", profile: "https://unsplash.com/@karishea", source: unsplash("1SAnrIxw5OY") },
  },
  servicePortals: {
    src: "/photos/service-portals.webp",
    width: 1600,
    height: 1066,
    alt: {
      tr: "Bir lastik deposunda etiketli lastiklerle dolu raflar",
      en: "Shelves of labelled tyres in a tyre warehouse",
    },
    credit: { name: "Robert Laursoo", profile: "https://unsplash.com/@robineero", source: unsplash("ebNa1XKQX_8") },
  },
  serviceOperations: {
    src: "/photos/service-operations.webp",
    width: 1600,
    height: 1068,
    alt: {
      tr: "Gün ışığı alan bir kafede, üzerinde menü ve bardaklar olan yuvarlak masa",
      en: "A round café table with a menu and glasses in daylight",
    },
    credit: { name: "Sandra Seitamaa", profile: "https://unsplash.com/@seitamaaphotography", source: unsplash("OFJGlG3sKik") },
  },
  processSketch: {
    src: "/photos/process-sketch.webp",
    width: 1600,
    height: 1066,
    alt: {
      tr: "Kâğıt üzerinde kalemle ekran taslağı çizen bir el",
      en: "A hand sketching screen layouts on paper",
    },
    credit: { name: "Kelly Sikkema", profile: "https://unsplash.com/@kellysikkema", source: unsplash("gcHFXsdcmJE") },
  },
  pricingPapers: {
    src: "/photos/pricing-papers.webp",
    width: 1600,
    height: 900,
    alt: {
      tr: "Açık gri masada yazılı sayfalar, altın renkli bir kalem ve küçük bir kâse",
      en: "Written pages, a gold pen and a small bowl on a light grey desk",
    },
    credit: { name: "NORTHFOLK", profile: "https://unsplash.com/@northfolk", source: unsplash("Ok76F6yW2iA") },
  },
  directionHorizon: {
    src: "/photos/direction-horizon.webp",
    width: 1600,
    height: 1066,
    alt: {
      tr: "Sakin denizde ufuk çizgisi",
      en: "The horizon over a calm sea",
    },
    credit: { name: "Merih Tasli", profile: "https://unsplash.com/@merih82", source: unsplash("wF693gwxulQ") },
  },
  contactBosphorus: {
    src: "/photos/contact-bosphorus.webp",
    width: 1600,
    height: 1066,
    alt: {
      tr: "Güneşli bir günde Boğaz kıyısında yalılar",
      en: "Waterfront houses along the Bosphorus on a sunny day",
    },
    credit: { name: "Hulki Okan Tabak", profile: "https://unsplash.com/@hulkiokantabak", source: unsplash("A8ypl75BNmU") },
  },
  servicesRoom: {
    src: "/photos/services-room.webp",
    width: 1600,
    height: 1066,
    alt: {
      tr: "Beyaz, boş bir odada küçük bir çalışma masası ve sandalye",
      en: "A small desk and chair in an empty white room",
    },
    credit: { name: "Bench Accounting", profile: "https://unsplash.com/@benchaccounting", source: unsplash("nvzvOPQW0gc") },
  },
  studioTable: {
    src: "/photos/studio-table.webp",
    width: 1600,
    height: 1068,
    alt: {
      tr: "Bir masa başında çay fincanları ve tatlı tabakları arasında süren sohbet",
      en: "A conversation over teacups and plates at a table",
    },
    credit: { name: "Roman Kraft", profile: "https://unsplash.com/@iamromankraft", source: unsplash("suOsnKfTzMI") },
  },
  contactIstanbul: {
    src: "/photos/contactpage-istanbul.webp",
    width: 1600,
    height: 1071,
    alt: {
      tr: "Denizden bakışla İstanbul tarihi yarımadası ve camiler",
      en: "Istanbul's historic peninsula and mosques seen from the water",
    },
    credit: { name: "Engin Yapici", profile: "https://unsplash.com/@yapici", source: unsplash("WA1u0scVLZU") },
  },
} satisfies Record<string, SitePhoto>;

export type PhotoKey = keyof typeof photos;
