> **Superseded by docs/redesign-v4** (2026-12-17). Bu belge arşivdir; yeni yön için docs/redesign-v4/DESIGN.md.

# HIZIR Software — V3 Deneyim Yönetmenliği (Creative Direction)

> Durum: ONAYLANDI (2026-07-14) — sahibin 4 kararı:
> 1. **Atmosfer:** Dengeli yay (açık açılış → Çalışmalar koyu zirve → açık güven → koyu final; uzun gradyan geçişler).
> 2. **Sıra:** Hikaye önde → **Hero → Çalışmalar → Hizmetler → Süreç → Fiyatlandırma → SSS → Final.**
> 3. **Malzeme:** Yüksek sadakatli animasyonlu UI (video/gerçek kayıt ilk müşteri ekranları gelince).
> 4. **Omurga = GÖRÜNMEZ.** Ortada akan belirgin çizgi YOK. "Tek sistem" hissi; ortak ışık dili, senkron mikro-hareketler, tutarlı tasarım diliyle HİSSETTİRİLİR, gösterilmez.
> Yaklaşım: Creative Director. Amaç güzel site değil; "bu markayı kim yaptı?"
> dedirten, okunan değil DENEYİMLENEN bir ürün. Her hareketin bir amacı var.
> Referans his: Apple, Linear, Stripe, Framer, Miyavhav — kopya değil, kendi dilimiz.

---

## 1. Dürüst analiz (önce gerçek, sonra çözüm)

Teknik taban ve kod kalitesi **gerçekten iyi** — tipografi, boşluk, renk disiplini,
bileşen yapısı sağlam. Bu yüzden sıfırdan yazmıyoruz. Boşluk tam da senin dediğin
yerde: **anlatı bütünlüğü, yaşayan içerik ve atmosfer yayı.** Bölüm bölüm not:

| Bölüm | Durum | Dürüst değerlendirme |
|---|---|---|
| **Hero** | ⚠️ Zayıf | Konsept ("sipariş yolculuğu") doğru ama uygulama **üç ayrı yüzen kart** gibi okunuyor. Bağ zihinsel, içgüdüsel değil. "Tek ürün" hissi oluşmuyor — tam senin tespitin. |
| **Fiyatlandırma** | ⚠️ Orta | Temiz ve dürüst ama **ölü**. Sayılar sabit, kartlar sadece hover'da kalkıyor. Yaşayan ürün hissi yok. |
| **Çalışmalar (koyu)** | ✅ En güçlü an | Atmosfer değişimi sayfanın en iyi hamlesi. Ama demolar hâlâ statik SVG; "bir kez oynayan" tepkiler çok silik. Potansiyeli tam kullanılmıyor. |
| **Hizmetler (kod editörü)** | ⚠️ Orta | Fikir iyi, ama yazıp duruyor — **girdi var, çıktı yok**. İzole tek yüzey. Katılıyorum: fazla statik. |
| **Süreç** | ❌ Zayıf | Haklısın: PowerPoint hissi. Sebep, altta yatan düzenin klasik "4 numaralı daire" olması. Workflow hattı yardım ediyor ama kurtarmıyor. |
| **SSS** | ✅ İyi (bilinçli sakin) | Ritim için gerekli nefes. Fazla dokunmayalım. |
| **Fiyat sonrası akış** | — | Fiyat çok erken geliyor: ürünü/işi görmeden fiyat. Anlatı açısından tartışmalı (aşağıda). |
| **Footer / Final CTA** | ❌ Zayıf | "Final sahnesi" değil, sadece bir bölüm daha. Kapanış enerjisi yok. |

**Ritim problemi (kök neden):** açık → açık → **koyu** → açık → açık → açık.
Tek bir atmosfer değişimi var. "Her scroll'da yeni dünya" bu yüzden oluşmuyor.

**Sana katılmadığım tek nokta — video/gerçek kayıtlar:** Şu an gerçek bir ürün
ekranımız YOK (ürünler kurgu, "Demo" rozetli). Rastgele stok video veya jenerik
motion graphic eklemek premium'u **düşürür**, yükseltmez. Önerim: şimdi **sinema
kalitesinde, gerçekten çalışıyormuş gibi animasyonlu ürün yüzeyleri** yapalım;
video/gerçek ekran kayıtlarını ilk gerçek müşteri ekranları geldiğinde ekleyelim
(o zaman en güçlü "premium kanıtı" zaten gerçek olur). Bu bir erteleme değil,
doğru sıralama.

---

## 2. Büyük Fikir — "Bir işletme gözümüzün önünde canlanıyor"

Sayfa dağınık bölümler toplamı değil, **tek bir hikaye**: bir restoran, boş bir
taslaktan yaşayan-nefes alan bir dijital işletmeye dönüşüyor — HIZIR ile.

İki bağlayıcı unsur bu hikayeyi omurga yapar:

1. **Görünmez Omurga (ortak sistem dili):** Sayfanın ortasında akan görünür
   bir hat YOK. Bunun yerine "tek sistem" hissi şu ortak dille kurulur:
   (a) **Ortak ışık dili** — accent ışıması/glow her bölümde aynı gramerle;
   (b) **Senkron mikro-hareketler** — canlı olaylar (sipariş, sayaç, bildirim)
   ortak bir ritim/zamanlamayı paylaşır, sanki hepsi aynı sistemden besleniyor;
   (c) **Devralınan veri** — bir bölümde oluşan olay bir sonrakinde yankılanır
   (Hero'da düşen sipariş → Çalışmalar'da o adisyon → Fiyat'ta o ciro), böylece
   kullanıcı bilinçaltında "aynı işletmeyi/sistemi" izlediğini hisseder;
   (d) **Tutarlı tasarım grameri** — yüzey, radius, gölge, easing tek sözlük.

2. **Atmosfer Yayı (servisin ritmi gibi):** sabah ışığından akşam servisinin
   elektrikli karanlığına, oradan sonucun sıcak güvenine ve cesur bir finale:
   **Sabah (açık) → sistem kuruluyor → akşam servisi/kontrol odası (koyu, en
   dramatik) → sonuçlar (sıcak açık) → final (cesur koyu).** Geçişler sert
   değil; bölümler birbirinin içine uzun gradyanlarla erir.

Her bölüm bu hikayenin bir "bölümü". Bağımsız görsel dilleri var ama tek marka.

---

## 3. Sayfa sayfa yeni deneyim

Her bölüm için: **Amaç · Atmosfer · Hareket dili · Görsel dil · Duygu.**

### Sahne 0 — HERO · "Sistem uyanıyor"
- **Amaç:** 3 saniyede "bu bir web sitesi değil, çalışan bir ürün" dedirtmek.
- **Değişim (büyük):** Üç ayrı yüzen kartı BİRLEŞTİR. Tek, bağlı bir **komuta
  yüzeyi**: QR'dan sipariş girilir (üst) → aynı arayüzün içinde canlı sipariş
  rayına düşer → aynı yüzeyde ciro eğrisini yukarı kaldırır. Göz TEK ekosistem
  okur. Darbe kartlar arası değil, **tek ürünün içinde** akar. Yüklenişte
  bağlantılar bir kez "elektriklenir" (wiring), sonra doğal aralıklarla yaşar.
- **Atmosfer:** açık, şafak; rafine aura/yıldız akışı (mevcut, incelt).
- **Hareket:** başlık solda sabit çapa; ürün yüklenişte hayata "uyanır".
- **Görsel:** tek, yüksek sadakatli ürün yüzeyi.
- **Duygu:** "Gerçek, çalışan bir ürün."

### Sahne 1 — FİYATLANDIRMA · "Net teklif, yaşayan"
- **Amaç:** güven = netlik; ama ölü değil.
- **Değişim:** fiyatlar görünüre girince **sayarak dolar** (₺0→₺350). "En çok
  tercih edilen" kartta yavaş bir ışık akışı (gradient sheen). Hover'da imleci
  izleyen spotlight + fiyatın hafif nabzı. Kampanya bandı canlı bir aciliyet
  hissi taşır. Omurga hattı arkadan geçer.
- **Atmosfer:** en parlak, en sade bölüm (güven anı).
- **Görsel:** tipografi + sayı + ışık; mockup yok.
- **Duygu:** "Açık, dürüst, sürpriz maliyet yok."
- **Açık soru:** Fiyat bu kadar erken mi kalsın (StilSoftware modeli, net fiyat
  önde) yoksa hikaye önce mi (ürünü/işi göster, sonra fiyat)? Aşağıda soruyorum.

### Sahne 2 — ÇALIŞMALAR · "Akşam servisi / kontrol odası" (KOYU — dramatik zirve)
- **Amaç:** sayfanın "vay be" tepe noktası — ürünün gerçekten bir işletmeyi
  çalıştırdığını hissettirmek.
- **Değişim:** koyuyu derinleştir, en sinematik an yap. Üç demo **canlanır**:
  web sitesine rezervasyon düşer, QR menü taranıp sipariş verilir, POS'a canlı
  adisyon girer — hepsi omurga darbesi geldikçe tetiklenir. (İleride gerçek
  ekran kayıtları buraya.)
- **Atmosfer:** elektrikli karanlık, ürün zirvede canlı.
- **Görsel:** yüksek sadakatli animasyonlu ürün UI'ları.
- **Duygu:** "Bu gerçekten bir işletmeyi yönetiyor."

### Sahne 3 — HİZMETLER · "Atölye" (kod → canlı çıktı)
- **Amaç:** "bu ekip gerçekten inşa ediyor" hissi.
- **Değişim:** kod editörü artık yalnız yazmaz; **yanında çıktı canlı belirir**
  — kod yazıldıkça mini QR menü kendini kurar (girdi→çıktı bağı). Kartlarda
  spotlight + ikon tepkileri.
- **Atmosfer:** açık, teknik atölye.
- **Görsel:** kod editörü + canlı önizleme.
- **Duygu:** "Gerçekten üreten insanlar."

### Sahne 4 — SÜREÇ · "Tek bir yolculuk" (PowerPoint'i kır)
- **Amaç:** "öngörülebilir, kontrollü" ama sıkıcı değil.
- **Değişim:** 4 numaralı daireyi bırak. Tek sürekli **yolculuk rayı** (dikey
  veya diyagonal); her adım, omurga darbesi ona ulaşınca aktifleşir ve **kendi
  mini görseli** oynar (keşif→tasarım→geliştirme→yayın için ayrı küçük motif).
  Klasik grid yerine akış.
- **Atmosfer:** açık, taslaktan-inşaya.
- **Duygu:** "Kontrol bizde, süreç net."

### Sahne 5 — SSS · "Nefes"
- **Amaç:** ritim için sakinlik. Fazla dokunma.
- **Değişim:** minimal — accordion açılışı yumuşak, ok spring. Başka hareket yok.
- **Duygu:** "Sorular yanıtlandı."

### Sahne 6 — FİNAL (Footer + CTA) · "Kapanış sahnesi" (cesur koyu)
- **Amaç:** enerjiyi zirveye taşıyıp aksiyona dönüştür.
- **Değişim:** omurga hattı burada parlayan bir CTA'ya **çözülür**. Koyu,
  aurora sürüklenmesi, büyük güvenli tipografi; WhatsApp CTA doruk noktası.
  Buton fizik hissi (basınca çökme + geri tepme). "End credits" havası.
- **Atmosfer:** koyu, premium final.
- **Duygu:** "Başlamak istiyorum."

---

## 4. Ne kalır / ne değişir / ne iyileşir

- **Aynı kalır:** SSS; tüm teknik altyapı, bileşen mimarisi, i18n, admin panel,
  DB akışları, token sistemi.
- **Tamamen değişir:** Hero (tek ürün), Süreç (yolculuk rayı), Final/Footer.
- **Güçlü iyileşir:** Fiyatlandırma (yaşayan), Çalışmalar (sinematik zirve),
  Hizmetler (kod→çıktı), atmosfer yayı + omurga (yeni bağlayıcı katman).

## 5. Guardrail'ler (senin ricanın = benim kuralım)

1. **Amaç testi:** her hareket "neyi anlatıyor?" sorusuna cevap vermeli. Veremeyen
   çıkar. (Şu an dekoratif olanları da temizleyeceğim.)
2. **Sürekli hareket eden büyük obje YOK.** Hareket içerikte; yüzeyler sabit.
3. **Doğal aralıklar:** canlı olaylar (sipariş, bildirim) sürekli değil, nefes alır.
4. **Performans önce:** transform/opacity + canvas; ağır kütüphane yok; her canlı
   öğe yalnızca görünürken çalışır; reduced-motion'da durağan.
5. **Video şimdilik yok:** gerçek ürün ekranı gelene kadar yüksek sadakatli
   animasyonlu UI. Jenerik stok asla.

## 6. Uygulama fazları (her faz sonunda birlikte bakarız)

- **Faz A — Omurga + Hero:** veri akışı omurgasını kur; Hero'yu tek ürün yüzeyine
  dönüştür. (En büyük algı sıçraması.)
- **Faz B — Atmosfer yayı + zirve:** açık/koyu yayı yerleştir; Çalışmalar'ı
  sinematik zirveye çıkar; Final/Footer sahnesini kur.
- **Faz C — Yaşayan içerik:** Fiyat count-up + spotlight; Hizmetler kod→çıktı;
  Süreç yolculuk rayı; son cila.

---

## Onay bekleyen 4 yaratıcı karar
Aşağıdaki sorularla netleştireceğim (bkz. sohbet):
1. Atmosfer yayının cesareti (ne kadar koyuya gidelim?)
2. Bölüm sırası: fiyat önde mi, hikaye önde mi?
3. Görsel malzeme: yüksek sadakatli animasyonlu UI (öneri) mi, şimdi video/motion graphic mi?
4. Veri akışı omurgası tüm sayfada olsun mu?
