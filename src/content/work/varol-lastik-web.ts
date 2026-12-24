import type { WorkEntry } from "./types";

/**
 * Varol Lastik'in bağımsız tanıtım sitesi (bayi portalı ayrı vaka: varol-bayi-portali).
 * Alan adı varollastik.com henüz yayında değil: `domain` düz metin görünür. Site açılınca
 * bağlantı panelden (Admin > İşler) girilir ya da burada `liveUrl` doldurulur.
 */
export const varolLastikWeb: WorkEntry = {
  slug: "varol-lastik-web",
  kind: "client",
  client: "Varol Lastik",
  sector: {
    tr: "Lastik satışı ve servis",
    en: "Tyre sales and service",
  },
  year: 2026,
  title: {
    tr: "Lastikçi web sitesi",
    en: "Tyre shop website",
  },
  summary: {
    tr: "Varol Lastik'in Mersin'deki atölyesi için tanıtım sitesi: lastik türleri, atölye hizmetleri ve ebadı seçip WhatsApp'tan fiyat isteme.",
    en: "A website for Varol Lastik's workshop in Mersin: tyre types, workshop services and a way to pick a size and ask for a price over WhatsApp.",
  },
  challenge: {
    tr: "Varol Lastik'in bayileri için bir sipariş portalı vardı, ama aracıyla kapıya gelecek sürücüye hitap eden bir yeri yoktu. Sürücünün soruları ise belli: hangi lastik bana uygun, neyi ne kadar sürede yapıyorsunuz, neredesiniz, kaça olur?",
    en: "Varol Lastik already had an ordering portal for its dealers, but nothing that spoke to the driver who pulls up at the door. That driver's questions are clear: which tyre suits me, what do you do and how long does it take, where are you, and what will it cost?",
  },
  approach: {
    tr: "Siteyi portaldan ayrı, kendi başına duran bir tanıtım sitesi olarak kurduk. Kâğıt rengi zemin ve sinyal turuncusu, atölyenin fotoğraflarını öne çıkarıyor. Lastik türleri yana kayan büyük kartlarda duruyor ve her türün kendi diş izi çizimi var. Hizmet kartları kaydırdıkça üst üste biniyor. Fiyat bölümünde ziyaretçi taban, yanak ve jant ölçüsünü seçiyor, ebat büyük yazıyla okunuyor ve WhatsApp mesajı hazır açılıyor.",
    en: "We built it as a site of its own, separate from the portal. A paper-coloured background and signal orange put the workshop photography first. Tyre types sit on large cards that slide sideways, each with its own drawn tread mark. Service cards stack on top of each other as you scroll. In the price section visitors choose width, profile and rim, read the size in large type and open a ready-written WhatsApp message.",
  },
  highlights: [
    {
      tr: "Ebat seçici: binek, kamyon ve zirai lastik için ölçü seçiliyor, mesaj hazırlanıyor; göndermeden kimseye bir şey ulaşmıyor.",
      en: "Size picker: choose a size for car, truck or farm tyres and the message is prepared; nothing is sent until the visitor sends it.",
    },
    {
      tr: "Yaz, kış, 4 mevsim, SUV, hafif ticari, kamyon ve zirai lastikler için sade anlatım.",
      en: "Plain explanations of summer, winter, all-season, SUV, van, truck and farm tyres.",
    },
    {
      tr: "Montaj, balans, sensör değişimi ve lastik oteli için ayrı hizmet sayfaları.",
      en: "Separate service pages for fitting, balancing, sensor replacement and tyre storage.",
    },
    {
      tr: "Telefonda arama, WhatsApp ve yol tarifi her an ekranın altında.",
      en: "On phones, call, WhatsApp and directions stay at the bottom of the screen.",
    },
    {
      tr: "Google aramaları için yerel işletme verisi ve site haritası.",
      en: "Local business data and a sitemap for Google search.",
    },
  ],
  stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "GSAP"],
  domain: "varollastik.com",
  liveUrl: null,
  cover: {
    src: "/work/varol-lastik-web/site-cover.webp",
    alt: {
      tr: "Varol Lastik açılışı: siyah jant ve “Yol, lastiğinizle başlar.” başlığı",
      en: "Varol Lastik opening: a black wheel and the headline “The road starts with your tyres.”",
    },
    width: 1600,
    height: 1000,
    device: "desktop",
  },
  loop: { src: "/work/varol-lastik-web/site-loop.mp4", poster: "/work/varol-lastik-web/site-cover.webp", width: 1280, height: 800 },
  images: [
    {
      src: "/work/varol-lastik-web/site-1.webp",
      alt: { tr: "Yana kayan lastik türü kartları: 4 mevsim, SUV ve arazi", en: "Tyre type cards that slide sideways: all-season, SUV and off-road" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-3.webp",
      alt: { tr: "Ebat seçici: 205/55 R16 ve WhatsApp'tan fiyat isteme", en: "Size picker showing 205/55 R16 with a WhatsApp price request" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-2.webp",
      alt: { tr: "Atölye hizmetleri: lastik satışı ve montaj kartı", en: "Workshop services: tyre sales and fitting card" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-4.webp",
      alt: { tr: "Lastik oteli bölümü", en: "Tyre storage section" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-1.webp",
      alt: { tr: "Telefonda açılış ekranı", en: "Opening screen on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-2.webp",
      alt: { tr: "Telefonda ebat seçici", en: "Size picker on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-3.webp",
      alt: { tr: "Telefonda üst üste binen hizmet kartları", en: "Stacking service cards on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-4.webp",
      alt: { tr: "Telefonda lastik oteli bölümü", en: "Tyre storage section on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
  ],
  order: 3,
  featured: true,
  published: true,
  generatedImagery: false,
  sampleData: false,
  accent: { panel: "#EFE9DD", dark: false },
};
