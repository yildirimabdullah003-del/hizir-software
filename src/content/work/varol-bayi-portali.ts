import type { WorkEntry } from "./types";

/** Kaynak: docs/redesign-v4/cases/varol-bayi-portali/case.json (doğrulama notları orada). */
export const varolBayiPortali: WorkEntry = {
  "slug": "varol-bayi-portali",
  "kind": "client",
  "client": "Varol Lastik",
  "sector": {
    "tr": "Lastik toptan satış",
    "en": "Wholesale tyre distribution"
  },
  "year": 2026,
  "title": {
    "tr": "B2B Bayi Portalı",
    "en": "B2B Dealer Portal"
  },
  "summary": {
    "tr": "Varol Lastik bayilerinin kendilerine özel fiyatlarla ürün bulup sipariş verdiği, cari hesaplarını takip ettiği web portalı ve yönetim paneli.",
    "en": "A web portal and admin panel where Varol Lastik's dealers find tyres at their own prices, place orders and follow their account balance."
  },
  "challenge": {
    "tr": "Bayi siparişleri telefon ve mesajla yürüyordu; her bayinin fiyatı farklıydı ve stok bilgisi anlık paylaşılamıyordu. Bayiler ebatı her seferinde farklı biçimde yazıyor, doğru ürünü bulmak zaman alıyordu. Aynı katalog, fiyat ve stok gibi ticari bilgileri açığa çıkarmadan kurumsal web sitesinde de gösterilmeliydi.",
    "en": "Dealer orders ran over phone calls and messages; every dealer had a different price and stock could not be shared in real time. Dealers typed tyre sizes in many formats, so finding the right product was slow. The same catalogue also had to appear on the public website without exposing prices or stock levels."
  },
  "approach": {
    "tr": "Ürün özelliklerini koda gömmek yerine veriden tanımlanan bir özellik sistemi kurduk; filtreler bu tanımlardan otomatik oluşuyor. Fiyat tek liste fiyatı üzerine bayiye özel istisnalarla çözülüyor, nakit ve kart fiyatı aynı yerden hesaplanıyor. Siparişler tek bir veritabanı işleminde oluşuyor: stok koşullu düşülüyor, kalemler ad ve fiyatın o anki kopyasını saklıyor. Portal, fiyatsız bir genel API ile Varol Lastik'in web sitesini de besliyor.",
    "en": "Instead of hard-coding product properties, we built a data-defined attribute system; catalogue filters are generated from those definitions. Pricing is a single list price with per-dealer overrides, and cash and card prices come from one function. Orders are created in a single database transaction: stock is decremented conditionally and each line stores a snapshot of name and price. The portal also feeds Varol Lastik's public website through a price-free public API."
  },
  "highlights": [
    {
      "tr": "Dinamik özellik sistemi: Ebat, Mevsim, Desen gibi alanlar AttributeDefinition tablosunda tanımlı; yeni bir sektörde kod değil veri değişiyor.",
      "en": "Dynamic attribute system: fields like Size, Season and Pattern live in an AttributeDefinition table, so a new sector means new data, not new code."
    },
    {
      "tr": "Ebat arama normalizasyonu: 205/55R16, 205 55 16 ve 2055516 aynı ürünü buluyor; Türkçe karakterler de sadeleştirilerek aranıyor.",
      "en": "Size search normalisation: 205/55R16, 205 55 16 and 2055516 all find the same product, with Turkish characters folded for search."
    },
    {
      "tr": "Bayiye özel fiyat: liste fiyatı üzerine CustomerPrice istisnası; liste, sepet ve sipariş aynı fiyat fonksiyonunu kullanıyor.",
      "en": "Dealer-specific pricing: CustomerPrice overrides on top of the list price; listing, cart and checkout all use the same price function."
    },
    {
      "tr": "Aralıklı stok gösterimi: bayi kesin adet yerine \"Stokta 20+\", \"Son 4 adet\", \"Tükendi\" görüyor; eşikler yönetim panelinden ayarlanıyor.",
      "en": "Banded stock display: dealers see \"20+ in stock\", \"Last 4\" or \"Sold out\" instead of exact counts; thresholds are set from the admin panel."
    },
    {
      "tr": "Sipariş snapshot'ı ve güvenli stok düşümü: kalemler ürün adı ve birim fiyatı kopyalıyor, stok koşullu güncellemeyle eksiye düşmüyor.",
      "en": "Order snapshots and safe stock updates: lines copy product name and unit price, and conditional updates keep stock from going negative."
    },
    {
      "tr": "Bayi girişi telefon numarası ve şifreyle; şifreleri yönetici belirliyor. Giriş denemeleri hesap ve IP bazında sınırlı.",
      "en": "Dealers sign in with their phone number and a password set by the admin. Login attempts are rate-limited per account and per IP."
    },
    {
      "tr": "Web sitesi portaldan canlı besleniyor: /api/genel uç noktaları fiyat ve stok adedi vermeden katalog sunuyor, yanıtlar 5 dakika önbellekte tutuluyor.",
      "en": "The website is fed live by the portal: /api/genel endpoints serve the catalogue without prices or stock counts, cached for 5 minutes."
    }
  ],
  "stack": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Prisma 6",
    "PostgreSQL (Neon)",
    "iron-session",
    "Zod",
    "Vercel Blob",
    "Web Push",
    "Vercel"
  ],
  "liveUrl": {
    "href": "https://b2b-varollastik.com",
    "label": {
      "tr": "Bayi girişi (yalnızca yetkili bayiler)",
      "en": "Dealer sign-in (authorised dealers only)"
    }
  },
  "cover": {
    "src": "/work/varol-bayi-portali/cover.webp",
    "alt": {
      "tr": "Bayi anasayfası: ebat arama kutusu, bakiye ve açık sipariş özeti, kampanyalı ürünler (örnek veri)",
      "en": "Dealer home: size search, balance and open order summary, featured products (sample data)"
    },
    "width": 1600,
    "height": 1000,
    "device": "desktop"
  },
  "images": [
    {
      "src": "/work/varol-bayi-portali/desktop-1.webp",
      "alt": {
        "tr": "Bayi anasayfası: ebat arama kutusu, bakiye ve açık sipariş özeti, kampanyalı ürünler (örnek veri)",
        "en": "Dealer home: size search, balance and open order summary, featured products (sample data)"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-bayi-portali/desktop-2.webp",
      "alt": {
        "tr": "\"205 55 16\" araması 205/55R16 ebatlı ürünleri buluyor; marka, desen ve mevsim filtreleri (örnek veri)",
        "en": "Searching \"205 55 16\" finds 205/55R16 tyres; brand, pattern and season filters (sample data)"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-bayi-portali/desktop-3.webp",
      "alt": {
        "tr": "Bayi sipariş detayı: durum adımları, kalemler ve sipariş anındaki birim fiyatlar (örnek veri)",
        "en": "Dealer order detail: status steps, line items and unit prices captured at order time (sample data)"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-bayi-portali/desktop-4.webp",
      "alt": {
        "tr": "Yönetim paneli özeti: aylık satış, onay bekleyen siparişler, bakiyeler ve kritik stok (örnek veri)",
        "en": "Admin dashboard: monthly sales, pending orders, balances and low stock (sample data)"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-bayi-portali/desktop-5.webp",
      "alt": {
        "tr": "Yönetim panelinde özellik tanımları: filtreler bu tanımlardan oluşuyor",
        "en": "Attribute definitions in the admin panel: catalogue filters are generated from them"
      },
      "width": 1600,
      "height": 1000,
      "device": "desktop"
    },
    {
      "src": "/work/varol-bayi-portali/mobile-1.webp",
      "alt": {
        "tr": "Mobilde ebat araması ve alt gezinme çubuğu (örnek veri)",
        "en": "Size search on mobile with bottom navigation (sample data)"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    },
    {
      "src": "/work/varol-bayi-portali/mobile-2.webp",
      "alt": {
        "tr": "Mobil bayi anasayfası: bakiye ve açık sipariş kartları (örnek veri)",
        "en": "Mobile dealer home: balance and open order cards (sample data)"
      },
      "width": 780,
      "height": 1688,
      "device": "mobile"
    }
  ],
  "order": 1,
  "featured": true,
  "published": true,
  "generatedImagery": false,
  "sampleData": true
};
