/**
 * Arama sayfaları (/tr/<slug>): insanların Google'a ya da bir yapay zekâ asistanına
 * yazdığı somut ihtiyaçların doğrudan cevabı. Yalnızca Türkçe; İngilizce adres
 * /en/hizmetler'e yönlenir. Metin kuralları src/content/site/index.ts ile aynı:
 * klişe yok, uydurma sayı ya da müşteri yok. Her sayfa farklı bir aramayı hedefler,
 * aynı kelimeyi iki sayfaya koyma (sayfalar birbiriyle yarışır).
 */
export interface Topic {
  slug: string;
  /** Footer ve hizmetler sayfasındaki bağlantı metni. */
  label: string;
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  sections: { title: string; lead: string; body?: string[]; list?: string[] }[];
  /** Bu konudaki gerçek işler (src/content/work). */
  work: string[];
  faq: { q: string; a: string }[];
}

export const topics: Topic[] = [
  {
    slug: "web-sitesi-yaptirmak",
    label: "Web sitesi yaptırmak",
    metaTitle: "Web sitesi yaptırmak: süreç, fiyat ve sorulacaklar",
    description:
      "İşletmenize web sitesi yaptırmadan önce bilmeniz gerekenler: fiyatı ne belirler, sizden ne istenir, iş nasıl ilerler. İstanbul'dan Türkiye'nin her yerine web tasarım.",
    title: "İşletmenize web sitesi yaptırmak",
    intro:
      "HIZIR Software, işletmelere özel tasarlanmış web siteleri yapar. İstanbul'dayız, Türkiye'nin her yerinden işletmelerle uzaktan çalışıyoruz. Görüşmeden sonraki iki iş günü içinde kapsamı ve sabit fiyatı yazılı olarak iletiriz.",
    sections: [
      {
        title: "Fiyatı ne belirler",
        lead: "Fiyat, sitenin kaç sayfa olduğundan çok ne iş göreceğine bağlıdır.",
        body: [
          "Hizmetlerinizi ve telefonunuzu gösteren bir tanıtım sitesi ile stok, sipariş ya da randevu tutan bir site aynı iş değildir. Bu yüzden önce konuşur, sonra rakam veririz. Kapsam değişmedikçe fiyat değişmez.",
        ],
        list: [
          "Sayfa sayısı ve hazır metin, fotoğraf olup olmadığı",
          "İçeriği kendinizin mi değiştireceği",
          "Sipariş, randevu ya da stok gibi işlevler",
          "İkinci bir dil gerekip gerekmediği",
          "Yayından sonra aylık bakım isteyip istemediğiniz",
        ],
      },
      {
        title: "Sizden ne isteriz",
        lead: "Başlamak için eksiksiz bir dosya gerekmez.",
        list: [
          "Ne iş yaptığınız ve en çok hangi işi almak istediğiniz",
          "Telefon, adres ve çalışma saatleri",
          "Kendi işlerinizden fotoğraflar, telefonla çekilmiş olsa da olur",
          "Varsa logonuz ve alan adınız",
        ],
      },
      {
        title: "Kime yaptırırsanız yaptırın",
        lead: "Teklif alırken şu dört şeyi sorun.",
        list: [
          "Alan adı kimin adına kayıtlı olacak? Sizin adınıza olmalı.",
          "Yayından sonra küçük değişiklikleri kim, ne kadara yapacak?",
          "Site telefonda nasıl görünüyor? Yaptıkları bir işi kendi telefonunuzda açın.",
          "Google'da çıkması için sitede ne yapılacak?",
        ],
      },
    ],
    work: ["ulusanlar-oto", "varol-lastik-web"],
    faq: [
      {
        q: "Web sitesi ne kadar sürede biter?",
        a: "Kapsama göre değişir. Takvimi yazılı teklifte veririz, her aşamanın sonunda çalışan bir sürümü siz de görürsünüz.",
      },
      {
        q: "Instagram hesabım var, siteye gerek var mı?",
        a: "Instagram sizi zaten takip edenlere ulaşır. Google'a ihtiyacını yazan kişi ise işi yapan bir yer arar. Müşterinizin çoğu tavsiyeyle geliyorsa acele etmeyin, aramadan müşteri istiyorsanız site gerekir.",
      },
      {
        q: "Site açılınca Google'da hemen ilk sırada çıkar mıyım?",
        a: "Hayır, bunun sözünü kimse veremez. Siteyi doğru kurar ve Google'a bildiririz. Sıralama rakiplere, işletmenizin Google kaydına, yorumlarınıza ve zamana bağlıdır.",
      },
      {
        q: "İstanbul dışındayım, çalışabilir miyiz?",
        a: "Evet. Görüşmeyi telefonla ya da WhatsApp'tan yaparız. Yayındaki müşteri işlerimizden biri Mersin'deki Uluşanlar Oto'nun sitesidir.",
      },
    ],
  },
  {
    slug: "bayi-siparis-sistemi",
    label: "Bayi sipariş sistemi",
    metaTitle: "Bayi sipariş sistemi (B2B portal) toptancılar için",
    description:
      "Bayileriniz kendi fiyatlarıyla ürün bulup sipariş versin, stok ve cari hesap tek yerde dursun. Lastik, yedek parça, akü, hırdavat ve tekstil toptancıları için B2B bayi portalı.",
    title: "Toptancılar için bayi sipariş sistemi",
    intro:
      "Bayi sipariş sistemi, bayilerinizin kendi kullanıcı adıyla girip size özel tanımlanan fiyatları gördüğü ve siparişini kendisinin verdiği bir web portalıdır. HIZIR Software'in Varol Lastik için yaptığı portal bugün bayiler tarafından kullanılıyor.",
    sections: [
      {
        title: "Ne zaman gerekir",
        lead: "Siparişler telefonla ve mesajla geliyorsa, büyüdükçe karışır.",
        list: [
          "Aynı fiyatı ve stoku gün boyu telefonda tekrar ediyorsunuz",
          "Her bayinin fiyatı farklı ve doğru fiyatı bulmak zaman alıyor",
          "WhatsApp'tan gelen sipariş gözden kaçıyor ya da yanlış yazılıyor",
          "Bayi borcunu öğrenmek için sizi arıyor",
        ],
      },
      {
        title: "Sistemde neler var",
        lead: "Bayi siparişi verir, siz onaylarsınız.",
        list: [
          "Bayiye özel fiyat, nakit ve kart fiyatı",
          "Kesin adet göstermeden stok bilgisi: “Stokta 20+” ya da “Son 4 adet”",
          "Ebadı ya da ürün adını farklı yazsa da bulan arama",
          "Sipariş takibi ve cari hesap özeti",
          "Aylık satış, en çok satan ürün ve alacak raporları",
          "Kampanya duyuruları ve bildirimler",
        ],
      },
      {
        title: "Hangi işlere uyar",
        lead: "Lastik için kuruldu ama lastiğe bağlı değil.",
        body: [
          "Ürün özellikleri sistemde veri olarak tanımlanır. Lastikte ebat ve mevsim, tekstilde beden ve renk, aküde amper olabilir. Yedek parça, hırdavat ve ambalaj gibi bayisine düzenli mal satan işler için de aynı temel kullanılır.",
        ],
      },
    ],
    work: ["varol-bayi-portali"],
    faq: [
      {
        q: "Bayilerim bilgisayar kullanmıyor, bu işe yarar mı?",
        a: "Portal telefondan da açılır. Bayi, telefon numarası ve şifresiyle girer, uygulama indirmesi gerekmez.",
      },
      {
        q: "Rakiplerim fiyatlarımı görebilir mi?",
        a: "Fiyatlar yalnızca sizin hesap açtığınız bayilere görünür. İsterseniz aynı ürünler fiyatsız olarak kendi web sitenizde de listelenir.",
      },
      {
        q: "Kullandığım muhasebe programına bağlanır mı?",
        a: "Programa göre değişir. Hangi programı kullandığınızı ilk görüşmede sorar, bağlanıp bağlanamayacağını teklif vermeden önce söyleriz.",
      },
      {
        q: "Fiyatı nasıl belirleniyor?",
        a: "Ürün ve bayi sayısına, istediğiniz akışlara ve bağlanacak programlara göre. Görüşmeden sonraki iki iş günü içinde sabit fiyatı yazılı iletiriz.",
      },
    ],
  },
  {
    slug: "qr-menu-ve-pos",
    label: "QR menü ve POS yazılımı",
    metaTitle: "QR menü ve POS yazılımı: kafe ve restoranlar için",
    description:
      "Kafe ve restoranlar için QR menü, masa ve sipariş ekranı, satış noktası (POS) yazılımı. Fiyatı kendiniz değiştirin, müşteri menüyü telefonundan açsın.",
    title: "Kafe ve restoranlar için QR menü ve POS yazılımı",
    intro:
      "QR menü, müşterinin masadaki kodu okutup menüyü telefonunda açmasıdır. POS yazılımı ise siparişi, masayı ve hesabı tutar. HIZIR Software ikisini ayrı ayrı ya da birlikte kurar, personelinize kullanımını gösterir.",
    sections: [
      {
        title: "Hangisi size lazım",
        lead: "Derdiniz menüyse QR menü, sipariş ve hesapsa POS.",
        list: [
          "Fiyat değiştikçe menü bastırıyorsanız QR menü yeterli",
          "Sipariş mutfağa geç ya da yanlış gidiyorsa masa ve sipariş ekranı",
          "Gün sonunda kasa tutmuyorsa satış noktası yazılımı",
        ],
      },
      {
        title: "QR menüde neler var",
        lead: "Menüyü bir kez kurarız, sonra siz yönetirsiniz.",
        list: [
          "Ürün, fiyat ve fotoğrafı kendi panelinizden değiştirme",
          "Biten ürünü menüden kaldırma",
          "Uygulama indirmeden, telefonun tarayıcısında açılma",
          "İşletmenizin renkleri ve yazı tipiyle tasarım",
        ],
      },
    ],
    work: [],
    faq: [
      {
        q: "Fiyat değişince QR kodu yeniden mi basılacak?",
        a: "Hayır. Kod aynı adresi açar, siz panelden fiyatı değiştirince müşteri yeni fiyatı görür.",
      },
      {
        q: "POS yazılımı bankanın POS cihazıyla aynı şey mi?",
        a: "Hayır. Banka cihazı kartla ödeme alır. POS yazılımı siparişi, masayı ve satışı kaydeder. Elinizdeki cihazla birlikte kullanılıp kullanılamayacağını görüşmede netleştiririz.",
      },
      {
        q: "Yalnızca QR menü alabilir miyim?",
        a: "Evet. QR menüyle başlayıp sipariş ve satış ekranlarını sonra ekletebilirsiniz.",
      },
    ],
  },
  {
    slug: "oto-isletmeleri-web-sitesi",
    label: "Oto işletmeleri için web sitesi",
    metaTitle: "Kaportacı, lastikçi ve oto galeri web sitesi",
    description:
      "Kaportacı, göçükçü, lastikçi, oto servis ve galeriler için web sitesi. Önce ve sonra fotoğrafları, araç listesi, WhatsApp'tan fotoğraf gönderme. Gerçek örneklerle.",
    title: "Kaportacı, lastikçi ve oto galeriler için web sitesi",
    intro:
      "HIZIR Software oto işletmelerine web sitesi yapar. Göçük onarımı yapan Uluşanlar Oto ile lastikçi Varol Lastik müşterilerimizdir. Her işin müşterisi farklı bir şey sorar, siteyi o soruya göre kurarız.",
    sections: [
      {
        title: "Kaportacı ve göçükçü",
        lead: "Müşteri önce işçiliğinizi görmek, sonra fiyat sormak ister.",
        list: [
          "Kendi işlerinizden önce ve sonra kareleri",
          "Hasarın fotoğrafını WhatsApp'tan gönderme",
          "Boyasız göçük, dolu hasarı ve mini onarım için ayrı sayfalar",
        ],
      },
      {
        title: "Lastikçi ve oto servis",
        lead: "Sürücü ebadını seçer, fiyatı size sorar.",
        list: [
          "Ebat seçince hazır açılan WhatsApp mesajı",
          "Montaj, balans, rot ve lastik oteli gibi hizmetlerin anlatımı",
          "Telefonda her an görünen arama ve yol tarifi düğmeleri",
        ],
      },
      {
        title: "Oto galeri",
        lead: "İlan sitesinde aracınızın yanında başka galerilerin aracı da çıkar. Kendi sitenizde yalnız siz varsınız.",
        list: [
          "Eldeki araçlar: yıl, kilometre, boya ve değişen bilgisiyle",
          "Aracın fiyatını tek dokunuşla WhatsApp'tan sorma",
          "Satılan aracı listeden kendiniz kaldırma",
        ],
      },
    ],
    work: ["ulusanlar-oto", "varol-lastik-web", "oto-galeri"],
    faq: [
      {
        q: "Sahibinden mağazam var, ayrıca siteye gerek var mı?",
        a: "İkisi farklı iş görür. İlan sitesi araca bakanı getirir, kendi siteniz galerinizin adını arayanı ve sizi araştıranı karşılar. İlanlarınızı kapatmanız gerekmez.",
      },
      {
        q: "Fotoğraflarım telefonla çekildi, olur mu?",
        a: "Olur. Gerçek iş fotoğrafı hazır görselden iyidir. Müşterilerin plakalarını yayından önce kapatırız.",
      },
      {
        q: "Google'da işletme kaydım var, site ona bağlanır mı?",
        a: "Evet. Kaydınızdaki web sitesi düğmesi kendi sitenizi açar, sitedeki yol tarifi de kaydınıza götürür.",
      },
    ],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
