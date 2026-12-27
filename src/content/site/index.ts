import type { Localized } from "@/content/work/types";

/**
 * v4 pazarlama içeriğinin ortak, tipli kaynağı (ana sayfa, /hizmetler, /hakkimizda
 * aynı tanımları kullanır). Admin/DB'ye bağlı değildir — bkz. docs/redesign-v4/PLAN.md.
 * Metin kuralları: klişe yok, uydurma sayı yok, büyük harf etiket yok, "→" yok.
 */

export interface ServiceArea {
  id: "web" | "portals" | "operations";
  title: Localized;
  description: Localized;
  /** Teslim edilenler — somut çıktılar. */
  deliverables: Localized[];
  /** Bu alandaki örnek işlerin slug'ları (src/content/work). */
  work: string[];
}

export const serviceAreas: ServiceArea[] = [
  {
    id: "web",
    title: { tr: "Web siteleri", en: "Websites" },
    description: {
      tr: "Kurumsal siteler, ürün lansman sayfaları ve katalog siteleri. Hızlı açılan, iki dilli, içeriği sizin yönetebildiğiniz sayfalar.",
      en: "Company sites, product launch pages and catalogue sites. Fast, bilingual pages whose content you can manage yourself.",
    },
    deliverables: [
      { tr: "Tasarım ve geliştirme", en: "Design and development" },
      { tr: "Türkçe ve İngilizce içerik yapısı", en: "Turkish and English content structure" },
      { tr: "Arama motoru temeli ve hız ölçümü", en: "Search engine groundwork and performance checks" },
      { tr: "Yönetim paneli veya içerik dosyaları", en: "Admin panel or content files" },
    ],
    work: ["ulusanlar-oto", "varol-lastik-web", "oto-galeri", "nadide-sac-atolyesi", "we-parfum"],
  },
  {
    id: "portals",
    title: { tr: "Portallar ve iç sistemler", en: "Portals and internal systems" },
    description: {
      tr: "Bayi portalları, sipariş ve stok sistemleri, yönetim panelleri. Telefon ve mesajla yürüyen işleri tek bir sisteme taşıyoruz.",
      en: "Dealer portals, order and stock systems, admin panels. We move work that runs over phone calls and messages into one system.",
    },
    deliverables: [
      { tr: "Kullanıcı ve yetki yapısı", en: "Users and permissions" },
      { tr: "Sipariş, stok ve cari hesap akışları", en: "Order, stock and account balance flows" },
      { tr: "Yönetim paneli ve raporlar", en: "Admin panel and reports" },
      { tr: "Mevcut web sitesine veri bağlantısı", en: "Data connection to your existing website" },
    ],
    work: ["varol-bayi-portali"],
  },
  {
    id: "operations",
    title: { tr: "İşletme araçları", en: "Tools for day-to-day operations" },
    description: {
      tr: "Restoran ve mağazalar için QR menü, sipariş ekranları ve satış noktası yazılımı. İşletmenin her gün kullandığı küçük ama kritik araçlar.",
      en: "QR menus, order screens and point-of-sale software for restaurants and shops. Small but critical tools a business uses every day.",
    },
    deliverables: [
      { tr: "QR menü ve içerik yönetimi", en: "QR menu and content management" },
      { tr: "Sipariş ve masa ekranları", en: "Order and table screens" },
      { tr: "Satış noktası (POS) yazılımı", en: "Point-of-sale (POS) software" },
      { tr: "Kurulum ve personel eğitimi", en: "Setup and staff training" },
    ],
    work: [],
  },
];

export interface ProcessStep {
  title: Localized;
  description: Localized;
}

/** Gerçek çalışma sırası (4 adım). Numara yalnızca burada kullanılır. */
export const processSteps: ProcessStep[] = [
  {
    title: { tr: "Kapsam görüşmesi", en: "Scoping conversation" },
    description: {
      tr: "İşinizi, bugün nasıl yürüdüğünü ve neyin değişmesi gerektiğini konuşuruz. Gerekirse mevcut sistemlerinizi birlikte inceleriz.",
      en: "We talk through your business, how the work runs today and what needs to change. If needed, we look at your existing systems together.",
    },
  },
  {
    title: { tr: "Yazılı teklif", en: "Written proposal" },
    description: {
      tr: "Kapsamı, teslim edilecekleri, takvimi ve sabit fiyatı yazılı olarak iletiriz.",
      en: "We send the scope, deliverables, timeline and a fixed price in writing.",
    },
  },
  {
    title: { tr: "Tasarım ve geliştirme", en: "Design and development" },
    description: {
      tr: "Aşamalar halinde çalışırız; her aşamanın sonunda çalışan bir sürümü siz de görürsünüz.",
      en: "We work in stages; at the end of each stage you see a working version.",
    },
  },
  {
    title: { tr: "Yayın ve bakım", en: "Launch and care" },
    description: {
      tr: "Yayına alırız, ekibinize kullanımını gösteririz. Sonrasında aylık bakımla güncelleme ve destek sürer.",
      en: "We launch, show your team how to use it, and continue with updates and support under a monthly care plan.",
    },
  },
];

/** "Nasıl fiyatlıyoruz" — rakam yok, süreç net. */
export const pricingPrinciples: ProcessStep[] = [
  {
    title: { tr: "Önce kapsam", en: "Scope first" },
    description: {
      tr: "Fiyatı paket tablosundan değil, işin kapsamından çıkarırız.",
      en: "We price from the scope of the work, not from a package table.",
    },
  },
  {
    title: { tr: "İki iş gününde yazılı sabit teklif", en: "A fixed written quote within two working days" },
    description: {
      tr: "Görüşmeden sonraki iki iş günü içinde kapsamı ve sabit fiyatı yazılı olarak iletiriz. Kapsam değişmedikçe fiyat değişmez.",
      en: "Within two working days of our conversation we send the scope and a fixed price in writing. The price holds unless the scope changes.",
    },
  },
  {
    title: { tr: "Aşamalı ödeme", en: "Staged payments" },
    description: {
      tr: "Ödeme, işin aşamalarına bölünür; her aşama teslim edildikçe ilerler.",
      en: "Payment is split across the stages of the work and follows each delivery.",
    },
  },
  {
    title: { tr: "Yayın sonrası aylık bakım", en: "Monthly care after launch" },
    description: {
      tr: "Güncelleme, destek ve küçük değişiklikler için isteğe bağlı aylık bakım.",
      en: "An optional monthly plan for updates, support and small changes.",
    },
  },
];

/** Yön / vizyon — abartısız, "üzerinde çalıştığımız yön" diliyle. */
export const direction = {
  today: {
    tr: "Bugün işimiz işletme yazılımı: işletmelerin her gün kullandığı siteler, portallar ve iç sistemler.",
    en: "Today our work is business software: the sites, portals and internal systems businesses use every day.",
  },
  longTerm: {
    tr: "Uzun vadede üzerinde çalıştığımız Ar-Ge yönü otonom teslimat: HIZIR Drone. Henüz bir ürün değil; bir araştırma alanı.",
    en: "In the long term, the research direction we are working on is autonomous delivery: HIZIR Drone. It is not a product yet; it is a field of research.",
  },
} satisfies Record<string, Localized>;

/** Stüdyo künyesi (açılış sağ kolonu, hakkımızda). Yalnızca doğrulanmış bilgiler. */
export const studioFacts = {
  city: { tr: "İstanbul", en: "Istanbul" },
} satisfies Record<string, Localized>;
