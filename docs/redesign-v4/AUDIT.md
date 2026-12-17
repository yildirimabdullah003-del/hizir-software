# HIZIR Software sitesi: yeniden tasarım öncesi denetim (AUDIT)

Tarih: 2026-12-17 · Kaynak: `C:\Users\Abdullah Yıldırım\Downloads\hizir-software-skeleton\hizir-software`
Konteyner kopyası: `/home/claude/work/site` (167 dosya; node_modules, .next, .git, .env* hariç. .env.example dahil)
Kapsam: yalnızca denetim. Kodda hiçbir değişiklik yapılmadı.

---

## a. Build / çalıştırma tarifi

### Sonuç
- **Build, hiçbir env değişkeni olmadan geçiyor.** `DATABASE_URL`, `DIRECT_URL` ve `SESSION_SECRET` olmadan `next build` başarılı (EXIT 0, 40 statik sayfa).
- Public sayfaların hepsi DB yokken fallback'e düşüyor (aşağıda ayrıntı var). Prisma'nın log'a bastığı `PrismaClientInitializationError` satırları yalnızca gürültü; build'i kırmıyor.
- Build için **gerekli en az sahte env: hiçbiri.** Gerçek bir ortamda (internet açık, Prisma motoru inmiş) `DATABASE_URL` tanımsız olunca Prisma sorgu anında hata fırlatıyor. Bu hatayı `try/catch` yakalıyor ve sonuç aynı kalıyor. İstenirse `DATABASE_URL="postgresql://x:x@localhost:5432/x"` verilebilir, sonucu değiştirmez.
- `SESSION_SECRET` yalnızca **çalışma anında admin için** gerekli. Yoksa `/admin` ve `/admin/login` 500 dönüyor. 32 karakter veya daha uzun herhangi bir dummy değerle `/admin` → 307 `/admin/login` ve `/admin/login` → 200 oluyor.

### Konteynere özgü iki engel ve çözümü (kod değişmeden)
| Engel | Neden | Çözüm |
|---|---|---|
| `npm ci` başarısız | **package-lock.json, package.json ile senkron değil** ("Missing: @swc/helpers@0.5.24", next-intl alt bağımlılığı) | `npm install` kullanıldı. Lock'a yalnızca `node_modules/next-intl/node_modules/@swc/helpers 0.5.24` eklendi. Orijinal lock: `/home/claude/work/package-lock.orig.json` |
| `prisma generate` (postinstall) | `binaries.prisma.sh` proxy tarafından engelli (403) | `PRISMA_QUERY_ENGINE_LIBRARY` / `PRISMA_SCHEMA_ENGINE_BINARY` boş stub dosyalara yönlendirildi. Generate, DMMF'i WASM ile üretiyor; client oluşuyor ama sorgular çalışma anında hata veriyor (fallback'ler devreye giriyor) |
| `next build`: `next/font/google` Inter | `fonts.googleapis.com` engelli | `NEXT_FONT_GOOGLE_MOCKED_RESPONSES=/home/claude/work/build-shims/font-mock.cjs` (Next'in resmi test kancası). Mock, prisma paketindeki yerel `inter-latin` woff2'yi gösteriyor |
| OG görseli `Failed to load dynamic font for İş` | Satori, Türkçe glifler için Google'dan dinamik font çekmeye çalışıyor | Yalnızca uyarı. Görsel 200 dönüyor (Türkçe karakterler fallback fontla çiziliyor). Üretimde sorun yok |

### Tam komutlar (konteynerde çalıştı)
```bash
cd /home/claude/work/site
npm install --no-audit --no-fund            # ~46 sn (npm ci lock uyumsuzluğundan başarısız)
export NEXT_TELEMETRY_DISABLED=1
export NEXT_FONT_GOOGLE_MOCKED_RESPONSES=/home/claude/work/build-shims/font-mock.cjs
export PRISMA_QUERY_ENGINE_LIBRARY=/home/claude/work/fake-engines/libquery_engine-debian-openssl-3.0.x.so.node
export PRISMA_SCHEMA_ENGINE_BINARY=/home/claude/work/fake-engines/schema-engine
export PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1
npx prisma generate                          # <1 sn
npx next build                               # ~2 dk 06 sn (derleme 42 sn + lint/tip + SSG)
SESSION_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx npx next start -p 3123
```
Hazır betik: **`bash /home/claude/work/build-shims/build.sh`** (başlatmak için `... build.sh start 3123`). Stub'ları kendisi oluşturuyor. Build log'u: `/home/claude/work/build-nodb.log`.

### Duman testi (`next start`, DB yok)
`/`→307 `/tr` · `/tr`, `/en`, `/tr/calismalar`, `/en/hizmetler`, `/tr/hizmetler/kurumsal-web-siteleri`, `/tr/sw-check`, `/sitemap.xml`, `/robots.txt`, `/tr/opengraph-image` → 200 · `/en/works`, `/en/services` → 404 (EN slug yok, bkz. e) · `POST /api/contact` → `{"ok":true,"delivered":false}` · `POST /api/track` (visitorId'siz) → 400 (beklenen).

### Admin veri fonksiyonlarının DB'siz davranışı
| Fonksiyon | DB yokken | Not |
|---|---|---|
| `getStoredHome/Pricing/Showcase` (`features/admin/*/data.ts`) | `try/catch` → `null` → messages fallback | Güvenli |
| `getSiteContact` (`lib/site-contact.ts`) | `catch` → `siteConfig` FALLBACK | Güvenli |
| `getPublishedPageContent` (`features/admin/pages/data.ts`) | Kendisi **yakalamıyor**, çağıran `hizmetler/[slug]/page.tsx loadContent` yakalıyor | Güvenli; yeni bir çağıran eklenirse kendisi de try/catch istemeli |
| `listPages/getPage/listMedia/getSetting/listSettings/submissions/users/analytics` | Fallback yok. Yalnızca `ADMIN_PREVIEW=1` + `NODE_ENV!=production` iken sahte veri (`features/admin/preview.ts`) | Admin sayfaları `force-dynamic` olduğu için build'i etkilemiyor. Çalışma anında DB yoksa hata veriyorlar |

**Önemli davranış:** Marketing sayfaları **SSG**. `revalidate` export'u yok; tazeleme yalnızca admin action'larındaki `revalidatePath` ile oluyor. Vercel'deki `build:prod`, `prisma migrate deploy` sonrası build alıyor, yani DB içeriği build anında sayfaya gömülüyor.

---

## b. "AI estetiği" envanteri

Mevcut görünümü üreten parçalar aşağıda. Gerekçe belgeleri: `docs/EXPERIENCE-REDESIGN-V3.md` ve `docs/MOTION-MASTERPLAN.md` ("sahne", "aurora", "kontrol odası" dili). Yeni yönde bu iki belge **geçersiz/arşiv** sayılmalı.

### Bileşenler (import grafiği + karar)
| Dosya | Ürettiği efekt | Kim kullanıyor | Silinebilir mi |
|---|---|---|---|
| `components/sections/hero-gradient-mesh.tsx` | Ham WebGL shader, akan 5 renkli gradient mesh | yalnız `hero.tsx` | **Evet**, hero ile birlikte |
| `components/sections/hero-starfield.tsx` | Canvas yıldız/parçacık alanı, rAF döngüsü | yalnız `hero.tsx` | **Evet** |
| `components/sections/hero-ecosystem.tsx` (479 satır) | Yüzen QR menü → sipariş → ciro yüzeyleri, ışık darbesi, kurgu restoran siparişleri | yalnız `hero.tsx` | **Evet** (restoran/QR anlatısı da bitiyor) |
| `components/sections/hero.tsx` | Scroll parallax (useScroll/useSpring ×9), imleç parallax'ı, nokta ızgarası, `animate-ping` rozet, radial accent zemin | `(marketing)/page.tsx` | **Yeniden yazılmalı**. `HeroContent` prop sözleşmesi (admin `home.hero`) korunabilir |
| `components/sections/value-band.tsx` | İkon mikro-jestleri. **Metinler hard-coded TR** ("Sözleşme yok", "Tek panel QR · Web · POS"), i18n'siz | `(marketing)/page.tsx` | **Evet** |
| `components/sections/code-editor.tsx` (311 satır) | Kendi kendini yazan sahte kod editörü, neon sözdizimi renkleri, "restoran ayağa kalkıyor" kurgusu | `(marketing)/page.tsx` (ServicesPreview) | **Evet** |
| `components/sections/final-scene.tsx` | Koyu `#0a0c14` zemin, sürüklenen aurora + blur, `.shine` CTA | `(marketing)/page.tsx` | **Evet** (props sade bir CTA bölümüne taşınabilir) |
| `components/sections/animated-price.tsx` | Fiyatı ₺0'dan sayarak doldurma | `pricing-grid.tsx` | **Evet** |
| `components/sections/pricing-grid.tsx` | Spotlight kart, glow, AnimatedPrice, WhatsApp; QR/Web/POS ürünleri | `(marketing)/page.tsx` | **Değişmeli**. Admin pricing şemasına bağlı (bkz. d) |
| `components/sections/showcase-gallery.tsx` (357 satır) | Kodla çizilmiş **sahte** restoran demoları (`WebsiteDemo`, `QrMenuDemo`, `PosDemo`), gradient "yemek fotoğrafları", "Demo" rozeti | `page.tsx`, `calismalar/page.tsx`, `hizmetler/[slug]/page.tsx` (WebsiteDemo, QrMenuDemo) | **Değişmeli**: gerçek işler (parfüm, galeri, cafe, saat, Varol Lastik portalı) gerçek görsellerle. `imageUrl` yolu zaten var |
| `components/sections/process-steps.tsx` | Workflow animasyonu ("iş akışı çalışıyor") | `page.tsx`, `hizmetler/[slug]` | Sadeleştir. `ProcessStep` tipi `types/service-detail.ts`'de kullanılıyor |
| `components/sections/services-grid.tsx`, `packages-grid.tsx`, `feature-grid.tsx`, `values-grid.tsx`, `mission-vision.tsx` | `shadow-glow`, `.spot-overlay` imleç ışığı, whileHover/whileInView | çok yerde (footer dahil: services-grid) | Görsel katmanı sadeleştir, bileşenleri koru |
| `components/sections/cta-section.tsx`, `service-hero.tsx` | radial-gradient zemin | hizmetler/hakkımızda/çalışmalar | Sadeleştir |
| `components/layout/site-header.tsx` | "Yüzen cam ada" (backdrop-blur), scroll ilerleme hattı, `.shine` CTA. **CTA metni messages'tan** (`home.hero.primaryCta`), DB'den değil | `(marketing)/layout.tsx` | Yeniden yazılmalı (dil değiştirici ve mobil menü mantığı korunmalı) |
| `components/layout/site-footer.tsx` | Koyu `#0a0c14` footer | `(marketing)/layout.tsx` | Sadeleştir |
| `components/ui/button-link.tsx` | **Mıknatıs** efekti (imlece çekilme) + `.shine` | 7 yer | Motion'ı kaldır, API'yi koru (`href/variant/size`) |
| `components/motion/page-transition.tsx` | Rota başına fade/slide (AnimatePresence) | `(marketing)/layout.tsx` | Kaldırılabilir |
| `components/motion/reveal.tsx` + `lib/motion.ts` | Scroll-reveal fadeInUp/stagger | 14+ bileşen | Tutulabilir (ölçülü), ama varsayılanı kısalt veya kaldır |
| `components/motion/motion-provider.tsx` | `MotionConfig reducedMotion="user"` | `[locale]/layout.tsx` | Tut (framer kalırsa) |
| `components/motion/scroll-world-engine.js` (445 satır) + `.d.ts` + `scroll-world.tsx` | Sinematik kaydırma-kamera motoru, video scrub, global `html,body` CSS enjekte ediyor. AEONIS projesinden taşınmış | **Yalnız `app/[locale]/sw-check/page.tsx`** | **Evet**, sw-check ile birlikte silinebilir (marketing sitesinde kullanılmıyor) |
| `components/sections/map-panel.tsx` | radial-gradient harita paneli | **Kullanılmıyor (ölü kod)** | **Evet** |
| `components/sections/website-builder-teaser.tsx` | "Website Builder" teaser'ı (ürün yok) | `hizmetler/[slug]` | Büyük ihtimalle kaldır (gerçek olmayan ürün) |

### CSS (`src/app/globals.css`)
- `--shadow-glow` (accent ışıması), `.shine` (buton ışık süpürmesi), `.spot-overlay` (imleç spotlight'ı): **silinebilir**. Kullananlar: services-grid, pricing-grid, button-link, final-scene, site-header.
- Accent `#2b59ff` (doygun "AI mavisi") 4 yerde hard-coded tekrar ediyor: `globals.css`, `[locale]/layout.tsx` viewport `themeColor`, `app/manifest.ts`, `app/icon.tsx`/`apple-icon.tsx`/`opengraph-image.tsx`. Yeni paletle **hepsi** güncellenmeli.
- Font: yalnız `Inter` (`next/font/google`, iki layout'ta). İsviçre-grid yönünde değiştirilecek. **Öneri:** `next/font/local` + self-host. Hem konteyner build'i hem KVKK açısından daha iyi.
- `@media (prefers-reduced-motion)` bloğu iyi, korunmalı.
- Sayfa içi inline stiller: `(marketing)/page.tsx` içinde `Works` bölümü (`#0a0c14` gradient, radial glow blur(70px), nokta dokusu), `HomeFaq` ve `Process` gradient zeminleri, Pricing'de `🎉` emoji kampanya bandı.

### Pattern sayımı (src)
radial-gradient: 11 dosya · linear/bg-gradient: 7 · blur/backdrop-blur: 10 · glow: 9 · requestAnimationFrame: 5 · useScroll/useSpring: 3 · whileHover/whileInView: 14 dosya · `#0a0c14`: 3.

---

## c. Marketing sayfalarının veri akışı

Genel desen ("hibrit"): **DB (SiteSetting/PageTranslation) varsa DB kazanır, yoksa `messages/{locale}.json`.** Admin formları da varsayılanlarını messages'tan kuruyor.

| Sayfa / bölüm | Kaynak |
|---|---|
| `[locale]/layout.tsx`: metadata, JSON-LD | messages `site.*`, `services.items` + `getSiteContact()` (DB `siteMeta`/`socialLinks` → `siteConfig`) |
| `(marketing)/layout.tsx`: header, footer, WhatsApp float | messages (`nav`, `footer`, `whatsapp`, `site`, header CTA `home.hero.primaryCta`) + `getSiteContact()` |
| **Ana sayfa** Hero | `getStoredHome(locale).hero` → messages `home.hero` |
| ValueBand | **hard-coded TR** (bileşen içinde) |
| Works (vitrin) | `getStoredShowcase(locale).items` → messages `home.works.items`. Başlıklar her zaman messages `home.works.*` |
| ServicesPreview + CodeEditor | messages `home.services`, `services.items` (ilk 3). CodeEditor hard-coded |
| Process | `getStoredHome.process` → messages `process.*` |
| Pricing | `getStoredPricing(locale)` → messages `home.pricing` + `getSiteContact().whatsappNumber` |
| FAQ | `getStoredHome.faq` → messages `home.faq` |
| FinalScene CTA | `getStoredHome.cta` → messages `home.cta` |
| `/calismalar` | `getStoredShowcase` → messages `home.works.items`. Metin `home.works.*`, CTA `home.cta` |
| `/hizmetler` | yalnız messages `services.*` |
| `/hizmetler/[slug]` (6 slug, SSG, `dynamicParams=false`) | `getPublishedPageContent("service-detail", slug, locale)` (DB `PageTranslation`, `isPublished`) → messages `serviceDetails.<slug>`. İkonlar `src/content/services/<slug>.ts`. `serviceDemo` + `WebsiteDemo/QrMenuDemo` |
| `/hakkimizda` | yalnız messages `about.*` + `siteConfig` (menüde ve sitemap'te yok, URL'den erişilebiliyor) |
| `/iletisim` | messages `contact.*` + `getSiteContact()`. Form → `POST /api/contact` (DB'ye kayıt + Resend) |
| `/gizlilik`, `/kullanim-kosullari` | messages `privacy`, `terms` |
| `not-found`, `[...rest]` | messages `notFound` |

### Şemalar (zod, `src/features/admin/*/schema.ts`)
- **home** (`SiteSetting "home:{tr|en}"`): `hero{eyebrow,title,subtitle,primaryCta,secondaryCta,caption}` · `process{eyebrow,title,subtitle,steps[1..6]{id,title,description}}` · `faq{eyebrow,title,subtitle,items[1..12]{id,question,answer}}` · `cta{eyebrow,title,subtitle,primaryCta}`. Tüm alanlar zorunlu, boş olamaz.
- **pricing** (`"pricing:{locale}"`): `eyebrow,title,subtitle,whatsappCta,whatsappMessage,popularBadge,setupNote,note,campaign,discountBadge,annualLabel,setupLabel,setupSuffix` (hepsi min(1)), `products[≥1]{id,name,price,listPrice?,period,annualPrice?,annualListPrice?,setupPrice?,description,features[≥1],highlighted?}`. Aylık abonelik + kurulum + yıllık indirim modeline göre kurulmuş. **`campaign` zorunlu**, oysa UI boşsa gizliyor (şema/UI çelişkisi).
- **showcase** (`"showcase:{locale}"`): `items[1..6]{id,tag,title,description,imageUrl?(""|url)}`. Demo seçimi `id`'ye göre: `web-site|qr-menu|pos`.
- **pages / service-detail** (`Page` + `PageTranslation.content`): `hero{eyebrow,title,subtitle,primaryCta,secondaryCta?}` · `audience/offerings{eyebrow,title,subtitle?,items[]{id,title,description}}` · `packages{eyebrow,title,subtitle?,priceLabel,ctaLabel,tiers[]{id,name,description,features[],highlighted?}}` · `cta{title,subtitle,primaryCta}` · `websiteBuilder{badge,title,description,cta}` · `faq{eyebrow,title,items[]}`. `CONTENT_SCHEMAS` yalnız `"service-detail"`.
- **settings**: serbest JSON, anahtarlar `siteMeta{url,contactEmail,phone,whatsappNumber}`, `socialLinks[{name,href,icon}]`.
- Prisma modelleri: `User, Page, PageTranslation, MediaAsset, ContactSubmission, SiteSetting, AnalyticsEvent` + enum `Role, Locale(tr,en), SubmissionStatus`.

---

## d. Admin panel: yeniden tasarımda ne kırılır, en küçük yol

### Kırılma noktaları
1. **Admin form varsayılanları messages yapısına bağlı.** `app/admin/(dashboard)/home/page.tsx` `home.hero/faq/cta` ve `process` okuyor, `pricing/page.tsx` `home.pricing`, `showcase/page.tsx` `home.works.items`, `pages/[id]` önizlemesi `serviceDetails.<slug>`. Bu anahtarlar silinir veya yeniden adlandırılırsa, DB'de kayıt yoksa admin sayfaları **çalışma anında `undefined` hatasıyla çöker** (build yakalamaz, çünkü `force-dynamic`).
2. **Public taraf `as` cast'leriyle okuyor.** messages anahtarı kalkarsa ana sayfa build'de veya render'da kırılır (ör. `(home.works as …).items`).
3. **DB'de kayıtlı eski içerik yeni tasarıma sızar.** Üretim DB'sinde `home:tr`, `pricing:tr`, `showcase:tr` kayıtları varsa yeni ana sayfa, messages'ı güncellesek bile **eski QR/POS içeriğini** gösterir (DB kazanır).
4. **Showcase demo eşlemesi** `id ∈ {web-site, qr-menu, pos}`. Yeni id'ler (ör. `parfum`, `varol-b2b`) demo bulamaz ve `imageUrl` yoksa kart boş kalır.
5. **Pricing şeması** abonelik modeline kilitli. Proje bazlı veya "teklif al" modeli için alanlar uymuyor (`period`, `setupPrice`, `campaign` zorunlu).
6. **service-detail** şemasında `websiteBuilder` zorunlu (gerçek olmayan ürün). Slug listesi `config/services.ts` + `content/services/*.ts` + `messages.serviceDetails` + `sitemap.ts` + `preview.ts` içinde dağınık.
7. `revalidatePath` çağrıları sabit yollara (`/${locale}`, `/${locale}/calismalar`) bağlı. Rota değişirse admin kaydı sayfayı tazelemez.

### Önerilen en küçük yol
1. **Admin modüllerine ve Prisma şemasına bu turda dokunma** (migration yok).
2. Yeni marketing içeriği için **ayrı ve tipli statik kaynak** kur: ör. `src/content/site/*.ts` (projeler/vakalar, yetenekler) veya messages'ta **yeni namespace'ler** (`landing.*`, `work.*`). Yeni ana sayfa `getStoredHome/Pricing/Showcase`'i **çağırmasın**. Böylece DB'deki eski kayıtlar yeni tasarıma sızmaz.
3. **Eski messages anahtarlarını (`home.hero/pricing/works/faq/cta`, `process`, `serviceDetails`) silme.** Admin varsayılanları için yerinde kalsın (gerekirse "legacy" notu düşülür). İleride yeni yapıya admin bağlanınca temizlenir.
4. Admin sidebar'da kullanılmayan "Ana Sayfa / Fiyatlandırma / Çalışmalar" girişleri için geçici bir "yeni tasarımda kullanılmıyor" notu düşülebilir (opsiyonel, küçük UI değişikliği).
5. Sonraki faz: yeni içerik modeli (Project/CaseStudy: müşteri, sektör, rol, stack, görseller, canlı link, maskeli metrikler) için yeni zod şeması + `SiteSetting "work:{locale}"` (migration'sız) veya ayrı tablo. Admin'e ondan sonra bağlanır.
6. Hizmet detay sayfaları kaldırılır veya yeniden kurgulanırsa `sitemap.ts` PATHS ve `config/services.ts` birlikte güncellenmeli. Eski URL'ler için `next.config` `redirects` önerilir (SEO).

---

## e. i18n

- `src/i18n/routing.ts`: `locales ["tr","en"]`, `defaultLocale "tr"`, `localePrefix "always"`. **`pathnames` tanımı YOK**, yani EN de TR slug'larını kullanıyor: `/en/hizmetler`, `/en/calismalar`, `/en/iletisim`, `/en/hakkimizda`, `/en/gizlilik`, `/en/kullanim-kosullari`, `/en/hizmetler/<tr-slug>`. `/en/services` ve `/en/works` 404 dönüyor.
- `navigation.ts`: `createNavigation(routing)`. `request.ts`: `messages/${locale}.json` dinamik import.
- `middleware.ts` matcher: `api|admin|_next|_vercel|icon|apple-icon|*.*` hariç her şey. `/` → 307 `/tr`.
- Admin dil öneksiz ve TR-only. İçerik TR/EN ayrı kaydediliyor.
- Rotalar (app/[locale]/(marketing)): `/`, `/hizmetler`, `/hizmetler/[slug]` ×6, `/calismalar`, `/hakkimizda`, `/iletisim`, `/gizlilik`, `/kullanim-kosullari`, `[...rest]` (404). Ayrıca `[locale]/sw-check` (marketing grubu dışında), `[locale]/opengraph-image`.
- **Mesaj dosyaları** (tr 66 KB, en 63 KB; anahtar setleri birebir eşit, eksik çeviri yok). Üst düzey anahtarlar: `site, nav, home{hero,pricing,works,faq,services,about,cta}, services, serviceDetails{6 slug}, whatsapp, serviceDemo, process, about, contact{hero,form,info,map}, footer, terms, notFound, privacy`.
- **Kullanılmayan anahtarlar:** `home.about` (tüm blok), `nav.about` (navItems'tan çıkarılmış), `nav.cta` (header `home.hero.primaryCta` kullanıyor), `footer.quickLinksTitle`, `footer.servicesTitle`, `footer.contactTitle`. Kısmen: `contact.map` yalnız iletişim sayfasında metin olarak kullanılıyor, `map-panel.tsx` ölü.
- i18n dışı hard-coded TR metin: `value-band.tsx`, `code-editor.tsx`, `hero-ecosystem.tsx`, `showcase-gallery.tsx` demoları, `sw-check`. EN sayfada Türkçe görünüyorlar.
- Öneri: yeni tasarımda EN için `pathnames` ile yerelleştirilmiş slug'lar (`/en/work`, `/en/services`, `/en/contact`) ve eski yollara redirect.

---

## f. SEO

- **Site URL:** `config/site.ts resolveSiteUrl()`. `NEXT_PUBLIC_SITE_URL` yoksa veya `*.vercel.app` ise `https://hizirsoftware.com`, localhost'a izin var. Tek kaynak `siteConfig.url`. Kullananlar: `metadataBase`, `lib/seo.ts absoluteUrl/localeAlternates`, sitemap, robots, JSON-LD, Resend `from` domaini (`getSiteContact().url`, DB'den override edilebiliyor).
- **Metadata:** `[locale]/layout.tsx`: title template `%s · {site.name}`, description `site.tagline`, canonical + hreflang (tr/en), robots index/follow + googleBot, OG/Twitter (summary_large_image), opsiyonel `GOOGLE_SITE_VERIFICATION`. Her sayfa kendi `generateMetadata`'sını veriyor (title/description/canonical/alternates). Hizmet detayında DB `seoTitle/seoDescription` override'ı var.
- **Eksik:** `x-default` hreflang yok. Sayfa bazlı OG görseli yok (tek locale-level OG).
- **Sitemap** (`app/sitemap.ts`): 2 locale × (`""`, `/hizmetler`, `/calismalar`, `/iletisim`, `/gizlilik`, `/kullanim-kosullari`, 6 hizmet slug'ı) = 24 URL. `lastModified: new Date()` (her build'de değişiyor, anlamsız). `/hakkimizda` bilinçli olarak hariç.
- **robots.ts:** `allow: "/"`, **disallow yok.** `/admin`, `/api`, `/*/sw-check` taranabilir durumda.
- **JSON-LD** (`components/seo/organization-json-ld.tsx`): `@graph` = Organization+ProfessionalService (email, telefon, contactPoint, areaServed TR, sameAs, `makesOffer` hizmet listesi) + WebSite. Sahte rating yok. Logo `/icon` (32px PNG; Google için en az 112px önerilir).
- **OG görseli** (`[locale]/opengraph-image.tsx`): `next/og`, koyu `#0a0a0b` zemin + mavi "H" rozeti + `site.name` + `site.tagline`. Accent hard-coded. Türkçe glifler için dinamik Google font gerekiyor. Üretimde fontun gömülmesi önerilir.
- `app/icon.tsx`, `apple-icon.tsx`, `manifest.ts` (theme `#2b59ff`, start_url `/`). `site.tagline` ("dijital dönüşümü hızlandıran yazılım çözümleri") yeni vizyona göre değişmeli.

---

## g. Güvenlik / temizlik notları

1. **`app/[locale]/sw-check/page.tsx` canlıda prerender ediliyor** (`/tr/sw-check`, `/en/sw-check` → 200). Dosyanın kendisi "GEÇİCİ" diyor. Referans verdiği `public/_sw-check/*` dosyaları repoda **yok** (public'te yalnız `.gitkeep` var), yani sayfa kırık videolar yüklemeye çalışıyor. AEONIS markasını ifşa ediyor ve robots ile engelli değil. **Silinmeli**, `scroll-world*` 3 dosyası da birlikte.
2. **Ölü kod:** `components/sections/map-panel.tsx`. `home.about`, `nav.about/cta`, 3 footer anahtarı. `src/features/.gitkeep`, `hooks/.gitkeep`, `types/.gitkeep` (klasörler dolu veya boş, zararsız).
3. **robots:** `/admin`, `/api` için `disallow` eklenmeli. Admin layout'unda `robots: {index:false, follow:false}` zaten var (iyi), ama robots.txt seviyesinde de kapatılmalı.
4. **package-lock senkron değil.** `npm ci` başarısız oluyor. Vercel `npm install` kullandığı için fark edilmemiş. Lock yenilenip commit edilmeli.
5. **Bağımlılıklar:** tüm runtime bağımlılıkları kullanılıyor. `tsx` yalnız `db:seed` script'inde (normal). `next lint` Next 15.5'te deprecated, ESLint CLI'ya geçilmeli. Yeni tasarımda framer-motion kullanımı ciddi azalırsa bundle küçülür (ana sayfa First Load 201 KB). WebGL/canvas bileşenleri gidince client JS düşer.
6. **PII log'u:** `api/contact` DB yazımı başarısız ve `RESEND_API_KEY` yoksa ad/e-posta/mesajı **açık metin log'a basıyor** (konteyner testinde görüldü). KVKK açısından maskelenmeli.
7. **Rate-limit'ler** (contact 5/10 dk, track 60/dk, login 8 başarısız/15 dk) **instance başına bellek içi.** Serverless'ta zayıf. `x-forwarded-for` ilk değeri güveniliyor (Vercel'de kabul edilebilir).
8. `ADMIN_PREVIEW` iki kilitli (`NODE_ENV!=production` + env), güvenli. `SESSION_SECRET` 32 karakterden kısaysa açık hata fırlatıyor (iyi), ama `/admin` 500 dönüyor. Üretimde env'in tanımlı olduğu doğrulanmalı.
9. Middleware matcher `admin` kelimesiyle başlayan her yolu hariç tutuyor (`/administrator` gibi bir marketing slug'ı i18n'siz kalır). Küçük risk.
10. Showcase `imageUrl` düz `<img>` ile basılıyor (`next/image` değil). Blob URL'leri için `images.remotePatterns` tanımlı değil. Yeni tasarımda gerçek proje görselleri `public/` altında `next/image` ile verilmeli.
11. Dokümantasyon: `docs/EXPERIENCE-REDESIGN-V3.md` ve `MOTION-MASTERPLAN.md` mevcut AI estetiğinin gerekçesi. Yeni ADR ile "superseded" işaretlenmeli. `handoff.md` restoran/QR odaklı ürün anlatısı içeriyor, güncellenmeli.
12. `admin/preview.ts` demo verisi restoran senaryosu (yalnız dev). Gerçek dışı ama zararsız.
