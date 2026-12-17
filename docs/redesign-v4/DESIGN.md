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
- **Newsreader** (serif, opsz ekseni) — yalnızca büyük başlıklar ve açılış cümlesi. Ağırlık 400, harf aralığı -0.02em, satır 1.05.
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
