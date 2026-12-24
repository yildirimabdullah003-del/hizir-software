import type { WorkEntry } from "./types";

/** Canlı site: https://gocukcumersin.com — ekranlar 24.12.2026'da canlı siteden alındı. */
export const ulusanlarOto: WorkEntry = {
  slug: "ulusanlar-oto",
  kind: "client",
  client: "Uluşanlar Oto",
  sector: {
    tr: "Oto kaporta, boya ve göçük onarımı",
    en: "Car body, paint and dent repair",
  },
  year: 2026,
  title: {
    tr: "Göçükçü web sitesi",
    en: "Dent repair website",
  },
  summary: {
    tr: "Mersin'deki kaporta ve boyasız göçük onarım atölyesinin sitesi. Ziyaretçi önce ustalığı kendi işlerinde görüyor, sonra göçüğün fotoğrafını WhatsApp'tan gönderiyor.",
    en: "The website of a body shop in Mersin that repairs dents without repainting. Visitors first see the craft in the shop's own jobs, then send a photo of their dent over WhatsApp.",
  },
  challenge: {
    tr: "Boyasız göçük onarımı anlatması zor bir iş: çoğu araç sahibi göçüğün boya olmadan düzelebileceğini bilmiyor, bilen de sonucun nasıl göründüğünü merak ediyor. Fiyat ise ancak göçük görülünce konuşulabiliyor. Sitenin hem yöntemi göstermesi hem de fotoğraf göndermeyi kolaylaştırması gerekiyordu.",
    en: "Paintless dent repair is hard to explain: many car owners do not know a dent can be removed without paint, and those who do want to see what the result looks like. Price can only be discussed once the dent has been seen. The site had to show the method and make sending a photo easy.",
  },
  approach: {
    tr: "Site, kapısı göçen ve yeniden düzelen klasik bir otomobilin üç boyutlu açılış filmiyle başlıyor. Ardından ustanın gerçekte kullandığı yöntem geliyor: ışığın sacdaki yansıması göçüğü ele verir, ziyaretçi bunu ekranda deneyebiliyor. Atölyeden çıkan gerçek araçlar kaydırmalı önce ve sonra kareleriyle duruyor. Üç soruluk kısa bir test, göçüğün boyasız onarıma uygun görünüp görünmediğini söylüyor. Her yol aynı yerde bitiyor: göçüğün yeri, nasıl olduğu ve aracın modeli seçiliyor, WhatsApp mesajı hazır açılıyor.",
    en: "The site opens with a three-dimensional film of a classic car whose door dents and straightens again. Then comes the method the craftsmen actually use: light reflected on the metal gives the dent away, and visitors can try it on screen. Real cars from the workshop follow as sliding before and after pictures. A short three-question check says whether a dent looks suitable for paintless repair. Every path ends in the same place: pick where the dent is, how it happened and the car model, and a ready-written WhatsApp message opens.",
  },
  highlights: [
    {
      tr: "Önce ve sonra kareleri: atölyenin kendi işleri, parmakla ya da fareyle kaydırılan bir çizgiyle karşılaştırılıyor.",
      en: "Before and after pictures: the workshop's own jobs, compared by dragging a line with a finger or mouse.",
    },
    {
      tr: "“Sizinki boyasız olur mu?” testi: boya, göçüğün şekli ve yeri hakkında üç soruyla ilk fikri veriyor, kesin cevabı ustaya bırakıyor.",
      en: "A “Can yours be done without paint?” check: three questions about paint, shape and position give a first idea and leave the final word to the craftsman.",
    },
    {
      tr: "Fotoğraf göndermek tek akış: telefonda ekranın altında her zaman arama ve fotoğraf gönderme düğmeleri var.",
      en: "Sending a photo is one flow: on phones, call and send-photo buttons always stay at the bottom of the screen.",
    },
    {
      tr: "Boyasız göçük düzeltme, dolu hasarı, mini onarım ve kaporta boya için ayrı sayfalar; her biri kendi sorularını yanıtlıyor.",
      en: "Separate pages for paintless dent repair, hail damage, small repairs and body paint, each answering its own questions.",
    },
    {
      tr: "Google aramaları için yerel işletme verisi, site haritası ve atölyenin Google kaydına yol tarifi bağlantısı.",
      en: "Local business data and a sitemap for Google search, plus a directions link to the workshop's Google listing.",
    },
  ],
  stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "GSAP", "WebGL", "Blender", "Cloudflare"],
  domain: "gocukcumersin.com",
  liveUrl: {
    href: "https://gocukcumersin.com",
    label: { tr: "gocukcumersin.com", en: "gocukcumersin.com" },
  },
  cover: {
    src: "/work/ulusanlar-oto/cover.webp",
    alt: {
      tr: "Uluşanlar Oto açılışı: kırmızı klasik otomobil ve “Göçük gider, boyanız kalır.” başlığı",
      en: "Uluşanlar Oto opening: a red classic car and the headline “The dent goes, your paint stays.”",
    },
    width: 1600,
    height: 1000,
    device: "desktop",
  },
  loop: { src: "/work/ulusanlar-oto/loop.mp4", poster: "/work/ulusanlar-oto/cover.webp", width: 1280, height: 800 },
  images: [
    {
      src: "/work/ulusanlar-oto/desktop-2.webp",
      alt: { tr: "Kaydırılan çizgiyle önce ve sonra karşılaştırması", en: "Before and after comparison with a draggable line" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/ulusanlar-oto/desktop-1.webp",
      alt: { tr: "“Işık göçüğü ele verir” bölümü: dokununca bükülen yansıma çizgileri", en: "“Light gives the dent away” section: reflection lines that bend when touched" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/ulusanlar-oto/desktop-3.webp",
      alt: { tr: "Üç soruluk boyasız onarım testi ve sonucu", en: "The three-question paintless repair check and its result" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/ulusanlar-oto/desktop-4.webp",
      alt: { tr: "Boyasız göçük düzeltme hizmet sayfası", en: "Paintless dent repair service page" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/ulusanlar-oto/mobile-1.webp",
      alt: { tr: "Telefonda açılış ekranı", en: "Opening screen on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/ulusanlar-oto/mobile-2.webp",
      alt: { tr: "Telefonda önce ve sonra kareleri", en: "Before and after pictures on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/ulusanlar-oto/mobile-3.webp",
      alt: { tr: "Telefonda boyasız onarım testi", en: "Paintless repair check on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/ulusanlar-oto/mobile-4.webp",
      alt: { tr: "Telefonda hizmet sayfası", en: "Service page on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
  ],
  order: 2,
  featured: true,
  published: true,
  generatedImagery: false,
  sampleData: false,
  accent: { panel: "#E9ECE9", dark: false },
};
