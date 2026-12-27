import type { WorkEntry } from "./types";

/**
 * 3D oto galeri demosu (`galeri/`). Ekranlarda yalnız E 63 S ve M5 var: S 65 modelini
 * yükleyenin sahibi olduğu doğrulanmadı. Model adları (CC BY 4.0) `highlights` içinden kaldırılamaz.
 */
export const otoGaleri: WorkEntry = {
  slug: "oto-galeri",
  kind: "studio",
  client: "HIZIR Motors",
  sector: { tr: "Oto galeri", en: "Car dealership" },
  year: 2026,
  title: { tr: "Arabası sitede gezilen galeri", en: "A dealership you can walk around online" },
  summary: {
    tr: "Oto galeriler için örnek site: ziyaretçi ışığı yakıyor, arabayı döndürüyor, kapısını açıyor, hangi parçanın boyalı olduğunu arabanın üstünde görüyor.",
    en: "A sample site for car dealers: visitors turn on the light, spin the car, open its doors and see on the car itself which panels were repainted.",
  },
  challenge: {
    tr: "İkinci el araba bakan biri önce şunu sorar: boyası, değişeni var mı? Çoğu galeri bunu telefonda anlatır, arabanın fotoğrafı da başka galerilerin ilanları arasında kaybolur. Galerinin kendi sitesinde aracın gezilebildiği ve bu sorunun sorulmadan cevaplandığı bir yer istedik.",
    en: "Anyone looking at a used car asks the same thing first: has it been repainted, has anything been replaced? Most dealers explain it over the phone, and the photos get lost among other dealers' listings. We wanted a site of the dealer's own where you can look around the car and that question is answered before it is asked.",
  },
  approach: {
    tr: "Site karanlık bir galeride açılıyor. Işık yanınca araba parmakla ya da fareyle dönüyor, çift dokununca yakınlaşıyor, kapıları açılıyor, rengi değişiyor. “Boyası var mı?” düğmesi arabayı sadeleştirip parçaları tek tek gösteriyor ve boyanın nedenini yazıyor. Aşağıda eldeki araçlar, fotoğraflı ve künyeli kartlarda duruyor. Arabasını satmak isteyen de boşlukları doldurup mesajı WhatsApp'tan gönderiyor.",
    en: "The site opens in a dark showroom. Once the light is on, the car turns under a finger or mouse, zooms in on a double tap, opens its doors and changes colour. The “Any repaint?” button strips the car back, goes through the panels one by one and says why each was painted. Below, the cars in stock sit on cards with photos and details. Someone selling a car fills in the blanks of a sentence and sends it over WhatsApp.",
  },
  highlights: [
    {
      tr: "Araba tarayıcıda gerçek zamanlı 3D: döndürme, yakınlaşma, kapı açma ve beş renk.",
      en: "The car is real-time 3D in the browser: spin, zoom, open the doors, five colours.",
    },
    {
      tr: "Boya ve değişen bilgisi arabanın üstünde, parça parça ve nedeniyle.",
      en: "Repainted and replaced panels shown on the car, part by part, with the reason.",
    },
    {
      tr: "“Bu aracı sor” düğmesi, araç adı yazılı WhatsApp mesajını hazır açıyor.",
      en: "“Ask about this car” opens a WhatsApp message with the car already named.",
    },
    {
      tr: "Araç kartları markaya göre süzülüyor; satılan araç listeden çıkıp satılanlara geçiyor.",
      en: "Car cards filter by make; a sold car leaves the list and moves to the sold section.",
    },
    {
      tr: "3D açamayan cihazda aynı yerde fotoğraf duruyor.",
      en: "Devices that cannot run 3D get a photo in the same place.",
    },
    {
      tr: "Bu sayfadaki 3D araba modelleri Sketchfab'dan, CC BY 4.0: “Mercedes-AMG E 63 S (W213)” Mona x Supercars, “2018 Bmw M5 F90” Res1n. Renk ve malzemeleri değiştirdik.",
      en: "3D car models on this page are from Sketchfab, CC BY 4.0: “Mercedes-AMG E 63 S (W213)” by Mona x Supercars, “2018 Bmw M5 F90” by Res1n. We changed colours and materials.",
    },
  ],
  stack: ["Three.js", "WebGL", "TypeScript", "Vite"],
  liveUrl: null,
  cover: {
    src: "/work/oto-galeri/cover.webp",
    alt: { tr: "Karanlık galeride ışık altında lacivert Mercedes-AMG E 63 S", en: "A dark blue Mercedes-AMG E 63 S under the light in a dark showroom" },
    width: 1600, height: 1000, device: "desktop",
  },
  loop: { src: "/work/oto-galeri/loop.mp4", poster: "/work/oto-galeri/loop-poster.webp", width: 1280, height: 800 },
  images: [
    {
      src: "/work/oto-galeri/desktop-1.webp",
      alt: { tr: "Boyası var mı: sağ arka kapı boyalı, diğer parçalar orijinal", en: "Repaint check: right rear door painted, other panels original" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/oto-galeri/desktop-2.webp",
      alt: { tr: "Kapıları açık kiraz rengi BMW M5", en: "A cherry red BMW M5 with its doors open" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/oto-galeri/desktop-3.webp",
      alt: { tr: "Araç penceresi: fotoğraflar, kilometre, motor ve boya bilgisi", en: "Car window: photos, mileage, engine and paint details" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/oto-galeri/desktop-4.webp",
      alt: { tr: "“Arabanızı da alırız” bölümü: doldurulan cümle ve WhatsApp düğmesi", en: "“We buy cars too” section: a fill-in sentence and a WhatsApp button" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/oto-galeri/mobile-1.webp",
      alt: { tr: "Telefonda 3D araba, renkler ve düğmeler", en: "The 3D car, colours and buttons on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/oto-galeri/mobile-2.webp",
      alt: { tr: "Telefonda boya ve değişen listesi", en: "Repaint list on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/oto-galeri/mobile-3.webp",
      alt: { tr: "Telefonda araba satma mesajı", en: "The sell-your-car message on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
  ],
  order: 4,
  featured: true,
  published: true,
  generatedImagery: false,
  sampleData: true,
  accent: { panel: "#1B1D1F", dark: true },
};
