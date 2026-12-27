import type { WorkEntry } from "./types";

/**
 * Varol Lastik'in bağımsız tanıtım sitesi (bayi portalı ayrı vaka: varol-bayi-portali).
 * varollastik.com yayında; ekranlar 27.12.2026'da canlı siteden çekildi.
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
    tr: "Varol Lastik'in Mersin'deki atölyesi için tanıtım sitesi: lastik türleri, akü, ticari jant, atölye hizmetleri ve WhatsApp'tan fiyat isteme.",
    en: "A website for Varol Lastik's workshop in Mersin: tyre types, batteries, commercial wheels, workshop services and price requests over WhatsApp.",
  },
  challenge: {
    tr: "Varol Lastik'in bayileri için bir sipariş portalı vardı, ama aracıyla kapıya gelecek sürücüye hitap eden bir yeri yoktu. Sürücünün soruları ise belli: hangi lastik bana uygun, neyi ne kadar sürede yapıyorsunuz, neredesiniz, kaça olur?",
    en: "Varol Lastik already had an ordering portal for its dealers, but nothing that spoke to the driver who pulls up at the door. That driver's questions are clear: which tyre suits me, what do you do and how long does it take, where are you, and what will it cost?",
  },
  approach: {
    tr: "Siteyi portaldan ayrı, kendi başına duran bir tanıtım sitesi olarak kurduk. Kâğıt rengi zemin ve sinyal turuncusu, atölyenin fotoğraflarını öne çıkarıyor. Lastik türleri, akü ve ticari jant yana kayan büyük kartlarda duruyor; her birinin kendi çizgi deseni var. Hizmet kartları kaydırdıkça üst üste biniyor. Fiyat bölümünde ziyaretçi lastik, akü ya da jant seçip ölçüsünü giriyor; ölçü büyük yazıyla okunuyor ve WhatsApp mesajı hazır açılıyor.",
    en: "We built it as a site of its own, separate from the portal. A paper-coloured background and signal orange put the workshop photography first. Tyre types, batteries and commercial wheels sit on large cards that slide sideways, each with its own line pattern. Service cards stack on top of each other as you scroll. In the price section visitors pick a tyre, battery or wheel and enter its size, read it back in large type and open a ready-written WhatsApp message.",
  },
  highlights: [
    {
      tr: "Fiyat isteme: lastik, akü ya da jant için ölçü giriliyor, mesaj hazırlanıyor; göndermeden kimseye bir şey ulaşmıyor.",
      en: "Price request: enter a size for a tyre, battery or wheel and the message is prepared; nothing is sent until the visitor sends it.",
    },
    {
      tr: "Yaz, kış, 4 mevsim, SUV, hafif ticari, kamyon ve zirai lastikler ile akü ve ticari jant için sade anlatım.",
      en: "Plain explanations of summer, winter, all-season, SUV, van, truck and farm tyres, plus batteries and commercial wheels.",
    },
    {
      tr: "Montaj, balans, sensör değişimi, akü ve ticari jant için ayrı hizmet sayfaları.",
      en: "Separate service pages for fitting, balancing, sensor replacement, batteries and commercial wheels.",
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
  liveUrl: { href: "https://varollastik.com", label: { tr: "varollastik.com", en: "varollastik.com" } },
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
      alt: { tr: "Yana kayan ürün kartları: akü ve ticari jant", en: "Product cards that slide sideways: batteries and commercial wheels" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-3.webp",
      alt: { tr: "Fiyat isteme: 60 Ah binek aküsü seçili", en: "Price request with a 60 Ah car battery selected" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-2.webp",
      alt: { tr: "Atölye hizmetleri: montaj ve balans kartları", en: "Workshop services: fitting and balancing cards" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-4.webp",
      alt: { tr: "Ticari ve kamyon jantı sayfası", en: "Commercial and truck wheel page" },
      width: 1600, height: 1000, device: "desktop",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-1.webp",
      alt: { tr: "Telefonda açılış ekranı", en: "Opening screen on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-2.webp",
      alt: { tr: "Telefonda fiyat isteme: lastik, akü, jant", en: "Price request on a phone: tyre, battery, wheel" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-3.webp",
      alt: { tr: "Telefonda üst üste binen hizmet kartları", en: "Stacking service cards on a phone" },
      width: 780, height: 1688, device: "mobile",
    },
    {
      src: "/work/varol-lastik-web/site-mobile-4.webp",
      alt: { tr: "Telefonda akü sayfası", en: "Battery page on a phone" },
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
