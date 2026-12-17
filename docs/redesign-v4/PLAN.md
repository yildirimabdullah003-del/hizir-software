# HIZIR Software — Site Yenileme v4: Uygulama Planı (Claude Code için)

Bu klasör (`docs/redesign-v4/`) claude.ai'de yapılan hazırlık çalışmasının çıktısıdır.
Claude Code bu planı uygulayacak. Okuma sırası: bu dosya → `DESIGN.md` → `AUDIT.md` → `cases/*/case.json`.

## Kullanıcının istekleri (2026-12-17)
1. Sitedeki gerçek olmayan demolar (Lezzet Durağı, Fincan Kahve, Saray Pide) kalkacak.
2. Gerçek işler girecek: Varol Lastik bayi portalı (canlı, gerçek müşteri) + Varol web + stüdyo işleri (parfüm, saat, kuaför, medya).
3. Yapay zekayı andıran font, animasyon ve renk tonları kaldırılacak.
4. Bugüne kadar gelinen vizyon siteye yansıyacak.
5. Kararlar: Varol müşteri adıyla, veriler sahte/maskeli; fiyatlandırma kararı stüdyoya bırakıldı (→ paket fiyat tablosu kalkıyor, "Nasıl fiyatlıyoruz" süreci geliyor);
   görsel yön = İsviçre ızgara + editoryal serif karışımı.

## Açık kararlar (Claude Code başlamadan Abdullah'a SOR)
1. **AI üretimi görseller.** we-parfum'un tüm fotoğrafları ChatGPT ile, filmi Veo ile üretilmiş (`we-parfum/scripts/forge-media.mjs`).
   hizir-parfum ve AURELIOS görselleri de büyük olasılıkla üretilmiş (altın girdaplar, dumanlı şişe). Bu, "AI izi olmasın" isteğiyle çelişiyor.
   Öneri: Ana sayfada yalnızca Varol (2 iş) + NADİDE + WE (en sade görselli olanlar). Diğerleri /calismalar'da "Stüdyo çalışması" etiketiyle,
   vaka sayfasında "Görseller üretken araçlarla hazırlanmıştır" notuyla. Alternatif: üretilmiş görselli işleri hiç koymamak.
2. **Verarista.** Gerçek bir şirket; gönderilmemiş/onaylanmamış yeniden tasarım önerisi. Ekranlarda logo, telefon, adres var.
   Öneri: Verarista'nın yazılı izni gelene kadar sitede YAYINLAMA (içerik hazır dursun, `published: false`).
3. **Canlı linkler.** Portal: `https://b2b-varollastik.com` (doğrulanmadı). Varol web sitesinin canlı adresi bilinmiyor. Abdullah'tan al.
4. **SMS girişi.** Portal README'sine göre üretimde SMS sağlayıcısı bağlı değil; vaka metninde "kodda destekleniyor, devreye alma aşamasında" diye yumuşat ya da çıkar.
5. **Galeri ve cafe projeleri.** Abdullah "parfüm, galeri, cafe, saat" dedi; galeri ve cafe klasörde bulunamadı. Klasörlerinin yerini sor; bulunursa aynı `case.json` şablonuyla ekle.
6. **NADİDE WhatsApp numarası.** `nadide/data/salon.js` içinde gerçek görünümlü bir numara var (demo site). Sadece bilgi.

## Hazır malzeme
- `cases/<slug>/` — 7 vaka: `case.json` (TR+EN metin, künye, stack, notes), `cover.webp`, `desktop-N.webp` (1600×1000), `mobile-N.webp` (390×844 @2x).
  Tüm ekranlar uydurma/örnek veriyle çekildi; gerçek kişi/fiyat/telefon yok. Varol ekranlarında "Örnek veri" notu görünmeli.
  - `varol-bayi-portali` (client) · `varol-lastik-web` (client) · `nadide-sac-atolyesi` · `we-parfum` · `hizir-parfum` · `aurelios-saat` · `verarista-media` (studio)
  - Bilinen küçük sorunlar: varol-bayi-portali desktop-2 ve mobile-1'de bir üründe BMW jant logosu görünüyor (değiştir ya da kırp).
- `DESIGN.md` — konum, bilgi mimarisi, renk/tip/ızgara/hareket kuralları. Bağlayıcıdır.
- `AUDIT.md` — mevcut kodun denetimi: silinecek AI-estetiği bileşenleri, veri akışı, admin riskleri, i18n, SEO, güvenlik.

## Mimari karar (AUDIT §d'ye dayanarak)
- **Admin paneline ve Prisma şemasına dokunma.** messages/*.json içindeki eski `home.*`, `process`, `serviceDetails`, `pricing` anahtarlarını SİLME
  (admin formlarının varsayılanları bunlardan kuruluyor; silinirse admin çöker).
- Yeni pazarlama sayfaları **yeni bir statik içerik kaynağından** beslenir: `src/content/site/` (TS dosyaları) + messages'ta yeni namespace'ler (`v4.*`).
  Yeni ana sayfa `getStoredHome/getStoredPricing/getStoredShowcase` ÇAĞIRMAZ (eski QR/POS içeriği DB'den sızmasın).
- İşler: `src/content/work/<slug>.ts` (case.json'dan türetilmiş, `published` alanı ile) + görseller `public/work/<slug>/`.
- Admin'in yeni içerik modeline bağlanması ayrı, sonraki faz.

## Fazlar ve iş bölümü
Kural: aynı dosyaya iki ajan aynı anda yazmaz. Faz 2 tek elden; Faz 3'te ajanlar farklı dosya kümelerinde çalışır.

### Faz 0 — Hazırlık (ana oturum)
- Yeni branch: `redesign-v4`. `npm install` ile lock dosyasını senkronla (AUDIT: `npm ci` lock uyumsuzluğundan kırılıyor).
- Açık kararları Abdullah'a sor (yukarıda).

### Faz 1 — Temizlik (1 ajan)
- Sil: `hero-gradient-mesh`, `hero-starfield`, `hero-ecosystem`, `value-band`, `code-editor`, `final-scene`, `animated-price`, `page-transition`,
  `map-panel`, `scroll-world*` (3 dosya), `app/[locale]/sw-check`, `website-builder-teaser` (kullanılmıyorsa). `button-link` mıknatıs efektini kaldır.
- `globals.css`: `.shine`, `.spot-overlay`, `--shadow-glow`, gradyanlar, elle yazılmış `#2b59ff` (4 yer) temizlenir.
- `docs/EXPERIENCE-REDESIGN-V3.md` ve `MOTION-MASTERPLAN.md` başına "Superseded by docs/redesign-v4" notu.
- typecheck + build geçmeli.

### Faz 2 — Tasarım sistemi ve iskelet (ana oturum, tek elden)
- Fontlar: `next/font/google` ile **Newsreader** (display, opsz) + **Schibsted Grotesk** (gövde). `latin-ext` alt kümesi (Türkçe). Inter kalkar.
- `globals.css @theme`: DESIGN.md renk token'ları (paper #FFFFFF, ink #000000, graphite #5F5F5C, stone #EFEFEC, rule #D4D4D0, hizir #0E5A3A), tip ölçeği, 12 kolon ızgara yardımcıları.
- Yeni `Container`, `Grid`, `SectionHeader` (sol kolon başlık, sağ içerik), `WorkCard` (görsel + künye satırı + "Müşteri işi / Stüdyo çalışması"), `Button` (2px köşe, ok yok).
- Header (logo, İşler, Hizmetler, Stüdyo, İletişim, TR/EN, "Projenizi anlatın") ve footer sadeleşir; cam efekti, ilerleme çizgisi kalkar.
- framer-motion yalnızca açılış cümlesinin tek seferlik maske açılışı için kalır (ya da CSS ile yapılıp paket kaldırılır). `prefers-reduced-motion` tam saygı.

### Faz 3 — Sayfalar (paralel, 3 ajan, ayrı dosya kümeleri)
- **Ajan A — Ana sayfa** `(marketing)/page.tsx`: Açılış → İşler (Varol büyük + 3 iş) → Ne yapıyoruz (3 alan) → Nasıl çalışıyoruz (4 adım)
  → Nasıl fiyatlıyoruz (kapsam görüşmesi, 2 iş gününde yazılı sabit teklif, aşamalı ödeme, yayın sonrası aylık bakım; RAKAM YOK)
  → Yön (bugün işletme yazılımı; uzun vadeli Ar-Ge: otonom teslimat/HIZIR Drone, abartısız) → İletişim bloğu.
- **Ajan B — İşler**: `/calismalar` (tüm yayınlanan işler) + yeni `/calismalar/[slug]` (künye, sorun, yaklaşım, öne çıkanlar, galeri, sonraki iş),
  `generateStaticParams`, metadata/OG, sitemap'e ekleme. `next/image` kullan.
- **Ajan C — Diğer sayfalar**: `/hizmetler` tek sayfa (3 alan + teslim edilenler); eski `/hizmetler/[slug]` → `/hizmetler`'e 308 yönlendirme
  (veya sayfaları koru ama nav'dan çıkar — admin `PageTranslation` kullanıyor, AUDIT'e bak); `/hakkimizda` = Stüdyo; `/iletisim` görsel uyum (form ve API aynı kalır).
- Her ajan TR+EN metni yazar (yeni `v4.*` namespace). Metin kuralları DESIGN.md'de: klişe yok, uydurma sayı yok, büyük harf etiket yok, "→" yok.

### Faz 4 — SEO ve temizlik (1 ajan)
- Yeni tagline ve açıklamalar, JSON-LD (Organization + vakalar için CreativeWork), `x-default` hreflang, robots'ta `/admin` `/api` engeli,
  sitemap `lastModified` sabitle, yeni OG görseli (beyaz zemin, serif cümle, yeşil işaret).
- AUDIT §10: iletişim formunun DB+Resend yokken kişisel veriyi açık metin loglamasını kaldır (KVKK).

### Faz 5 — Bağımsız kontrol (işi görmemiş 1 ajan)
- 375 / 768 / 1280 / 1600 px ekran görüntüleri; TR ve EN; klavye odağı; kontrast; Lighthouse.
- DESIGN.md'deki yasaklara karşı tarama (ALL-CAPS etiket, gradyan, glow, mono etiket, "→", tek kelime vurgulu başlık).
- Her vaka metnini `case.json` notes alanıyla karşılaştır: doğrulanmamış iddia kalmamalı.
- Admin panelin tüm sekmeleri açılıyor mu (ADMIN_PREVIEW=1 ile yerel).

### Faz 6 — Yayın
- Abdullah'a önizleme (Vercel preview branch'i). Onaydan sonra `master`'a merge → otomatik deploy.
- Sonra: `NEXT_PUBLIC_SITE_URL` doğrulaması, Neon parolası rotasyonu (eski güvenlik maddesi hâlâ açık).
