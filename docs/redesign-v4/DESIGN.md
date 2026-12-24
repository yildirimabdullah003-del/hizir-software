# HIZIR Software — Yeni site: konum, bilgi mimarisi, tasarım sistemi

## Konum (tek cümle)
İstanbul'da küçük bir yazılım ve tasarım stüdyosu: işletmelerin her gün gerçekten kullandığı
web sitelerini, portalları ve iç sistemleri tasarlayıp geliştiriyor.

- Kanıt önce gelir: sitenin omurgası işler. Varol Lastik (gerçek müşteri, canlı) en önde.
- Stüdyo çalışmaları dürüstçe "Stüdyo çalışması" etiketiyle. Kurgu demo yok, uydurma sayı yok.
- Paket fiyat tablosu kalkar. Yerine "Nasıl fiyatlıyoruz": kapsam görüşmesi → yazılı sabit teklif
  → aşamalı ödeme → yayın sonrası aylık bakım. Rakam yok, süreç net.
- Vizyon: bugün işletme yazılımı; uzun vade Ar-Ge yönü otonom lojistik (HIZIR Drone).
  Abartısız, "üzerinde çalıştığımız yön" diliyle.

## Bilgi mimarisi
TR (varsayılan) / EN
- `/` Ana sayfa: açılış cümlesi → İşler (Varol büyük, stüdyo işleri ızgara) → Ne yapıyoruz (3 alan)
  → Nasıl çalışıyoruz (4 adım, gerçek sıra) → Nasıl fiyatlıyoruz → Yön/vizyon → İletişim
- `/calismalar` tüm işler, filtre yok (6-7 iş için gereksiz)
- `/calismalar/[slug]` vaka sayfası: başlık, künye (müşteri, sektör, yıl, tür, teknoloji, canlı link),
  sorun → yaklaşım → öne çıkanlar, büyük görseller, sonraki iş
- `/hizmetler` tek sayfa, 3 alan + teslim edilenler. Eski /hizmetler/[slug] adresleri /hizmetler'e yönlenir
- `/hakkimizda` (nav adı "Stüdyo"): kim, nasıl çalışıyoruz, yön
- `/iletisim` form + doğrudan kanallar (mevcut form/API korunur)
- Admin panel ve /api dokunulmadan kalır

## Tasarım sistemi — İsviçre ızgara × editoryal serif

Konu: "Hızır" halk kültüründe darda kalana yetişen, yeşille anılan figür. Tek vurgu rengi buradan: koyu yeşil.

### Renk
| ad | hex | rol |
|---|---|---|
| paper | #FFFFFF | zemin (krem DEĞİL, saf beyaz) |
| ink | #000000 | metin, başlıklar (tonlu near-black değil) |
| graphite | #5F5F5C | ikincil metin (beyazda AA ≥ 4.5) |
| stone | #EFEFEC | görsel çerçeve zemini, form alanları |
| rule | #D4D4D0 | tek tip ayırıcı çizgi |
| hizir | #0E5A3A | tek vurgu: bağlantı alt çizgisi, odak halkası, "canlı" işareti, birincil buton |

Glow, gradient, cam efekti, gölge yok. Köşeler: görseller 0, butonlar/girdiler 2px.

### Tipografi
- **Unbounded** (geniş, 600) — yalnızca büyük başlıklar ve açılış cümlesi (kullanıcı seçimi, 2026-12-24; önceki: Newsreader). Uzun cümleler gövde yazısının kalınıyla.
- **Schibsted Grotesk** — gövde, arayüz, künyeler. 400/500. Tabular rakamlar künyelerde.
- Ölçek (Bringhurst klasik oranları): 14 / 16 / 18 / 24 / 36 / 48 / 72 / 96 px. Gövde 17-18px, satır 1.55, en fazla ~68 karakter.
- Yasak: tamamı büyük harf etiketler, başlıkta tek kelime vurgulama, mono etiketler, "→" ekli buton metinleri, orta nokta ile zincirlenmiş künyeler.

### Izgara ve yerleşim
12 kolon, 24px oluk, max 1440px, kenar boşluğu clamp(20px, 4vw, 56px). Her şey sola hizalı.

```
Açılış
| serif cümle (kolon 1-9, 72-96px)                    |          |
| kısa açıklama (1-6)     | butonlar                  | künye 10-12: İstanbul, kuruluş, şu an kabul edilen işler |

İşler
| VAROL BAYİ PORTALI — tam genişlik görsel (1-12)                         |
| ad (1-6)                         | sektör (7-9) | yıl/tür (10-12)        |
| stüdyo işi (1-6)                 | stüdyo işi (7-12)                    |
| stüdyo işi (1-6)                 | stüdyo işi (7-12)                    |

Bölüm başlıkları: sol kolonda (1-3) küçük grotesk başlık, içerik 4-12. Bu asimetri sitenin imzası.
```

### Hareket
Tek orkestre an: açılış cümlesinin satırları sayfa yüklenirken tek seferde, kısa (600ms) maskeden açılır.
Bunun dışında yalnızca etkileşime cevap veren hareket: iş görseli üzerine gelince imleçte iş adı etiketi değil —
sadece başlığın alt çizgisi yeşile döner. Scroll animasyonu, sayaç, parallax, scroll-world YOK.
prefers-reduced-motion: tamamen kapalı.

### İlkeler
1. İş konuşur, metin kısa kalır.
2. Bir cesur şey: devasa serif cümle ile kuru grotesk künyelerin yan yana duruşu. Gerisi sessiz.
3. Her yapı öğesi bilgi taşır: numara yalnızca süreç adımlarında; çizgi yalnızca künye ayırmada.
4. Dürüstlük tasarımın parçası: "Müşteri işi / Stüdyo çalışması" etiketi her kartta görünür.

## Varsayılanlara karşı kontrol (gözden geçirme)
- Krem + terracotta → saf beyaz + Hızır yeşili seçildi; yeşil konudan geliyor, asit yeşil değil.
- Gazete düzeni (yoğun sütun, her yerde ince çizgi) → çizgi yalnızca künyede; geniş beyaz alan, az sütun.
- SaaS kart kiti → kart yok; görsel + altında künye satırı.
- Şablon süsleri (ALL-CAPS eyebrow, mono, ·, →) → yasaklandı, yukarıda.
- Değişiklik: ilk taslakta hero'ya "canlı sipariş paneli" benzeri bir ürün maketi düşünmüştüm; bu eski sitenin kurgusunu
  tekrar ederdi. Yerine gerçek işin kendisi açılışın hemen altında, ilk ekranda görünür.

---

## v4.1 — apple.com incelemesinden ek kararlar (Abdullah, 2026-12-17) — BAĞLAYICI, yukarıdakini geçersiz kılar

Kaynak: "HIZIR Software site yenileme planı" belgesi, Renk paleti bölümü (claude.ai). Apple'ın rengini değil, rengi kullanma disiplinini alıyoruz.

### Renk paleti (yukarıdaki "Renk" tablosunun yerine)
| Rol | Ad | Hex | Kontrast |
|---|---|---|---|
| Zemin | Beyaz | #FFFFFF | |
| Panel (dönüşümlü bölüm, form alanı) | Taş | #F5F5F2 | |
| Çizgi (yalnızca dekor) | Kum | #DEDDD7 | 1,36:1 |
| Metin | Mürekkep | #1C1C1A | 17,1:1 |
| İkincil metin | Füme | #5E5D58 | 6,6:1 |
| Üçüncül (yalnızca 18px+ / metin dışı) | Kül | #86857F | 3,7:1 |
| Vurgu | Hızır yeşili | #0F6B52 | 6,5:1 |
| Vurgu hover/basılı | Koyu yeşil | #0B5641 | 8,7:1 |
| Hata | Kiremit kırmızı | #C2362B | 5,5:1 |
| Uyarı | Amber | #9A5800 | 5,6:1 |
| Koyu panel zemini | Gece | #111110 | |
| Koyu panel yüzeyi | Kömür | #1C1C1A | |
| Koyu panelde metin | Kırık beyaz | #F2F2EE | 16,8:1 |
| Koyu panelde ikincil | Açık füme | #A3A29C | 7,4:1 |
| Koyu panelde vurgu | Açık yeşil | #5CC49E | 8,9:1 |

Kurallar:
- Saf siyah ve saf gri yok; nötrler hafif sıcak. Degrade, ışıma, renkli gölge, cam yok.
- Vurgu yeşili yalnızca ana eylem butonunda, bağlantılarda ve odak halkasında; bir ekranda en fazla iki kez.
- Butonlar hap biçimi. Ana eylem yeşil; ikincil butonlar nötr (taş zemin, ince kenar). Koyu panelde ana buton beyaz zemin + koyu yazı.
- Bölümler Beyaz ve Taş arasında dönüşümlü; sayfada tek koyu bölüm = öne çıkan müşteri işi (Varol bayi portalı). Footer da koyu.
- Kalın başlık (serif 500 / grotesk 600), altında daha ince ve hafif açıklama (Füme, 400).
- Kartlarda tek yumuşak nötr gölge: `0 1px 2px rgba(28,28,26,.06), 0 8px 24px rgba(28,28,26,.06)`. Köşeler: kart paneli 20px, ekran 10px, buton hap (her şeyde aynı yuvarlaklık yok).

### Renk içerikten gelir
- Sayfa sakin ve neredeyse renksiz. Her iş kartı kendi proje rengini taşıyan bir panelde durur (Apple'daki ürün renkleri gibi; `WorkEntry.accent.panel`); renk panelin dışına, arayüze taşmaz.

### Demo/vaka gösterimi
- Her iş, sitenin en güçlü anını gösteren görselle sunulur.
- Girişi güçlü demolarda (NADİDE, AURELIOS, HIZIR parfüm, WE) 6–8 sn sessiz döngü (`public/work/<slug>/loop.mp4`, 1280×800 H.264, ~0,7–1,4 MB).
  Önce sabit kapak (`loop-poster.webp`) yüklenir; video ekrana girince iner; aynı anda yalnızca en görünür olan oynar;
  prefers-reduced-motion / veri tasarrufunda video hiç yüklenmez (`components/site/loop-video.tsx`).
- Döngünün yanında sitenin işlevsel bir ekranı ikinci görsel olarak durur (`WorkEntry.feature`): NADİDE renk hesaplayıcı,
  WE ten eğrisi, HIZIR parfüm nota piramidi, AURELIOS röntgen çizimi, Varol portalı mobil ebat araması, Varol web mobil arama.
- Varol Lastik bayi portalı gerçek, canlı iş olarak öne çıkar.
- Döngüler demo sitelerin kendisinden Chrome CDP screencast ile kaydedildi (tarif: oturum notları).

### Sonraya
- Ana sayfa açılışları (hero) çok sade bulundu; ilk tur bittikten sonra güçlendirilecek.
