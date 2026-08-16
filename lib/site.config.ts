/**
 * Sitenin tek yapılandırma kaynağı.
 *
 * İletişim bilgileri gerçek verilerle doldurulmuştur. Sosyal medya hesapları,
 * alan adı ve `stats` hâlâ temsilidir. Değişiklik gerektiğinde SADECE bu dosya
 * güncellenir; header, footer, iletişim sayfası, JSON-LD ve teklif formu
 * buradan beslenir.
 */

export const site = {
  name: "LedLamp",
  legalName: "LedLamp Reklam ve Tabela",
  tagline: "Proje · Tasarım · Uygulama",
  shortDescription:
    "LED tabanlı reklam tabelaları, kutu harf ve pleksi uygulamaları — tasarımdan montaja kendi atölyemizde üretiyoruz.",
  description:
    "LedLamp; pleksi logo, kutu harf, paslanmaz krom harf ve alüminyum tabela üretiminde CNC kesim, fiber lazer kesim, vakum pleksi ve lazer kaynak teknolojilerini tek çatı altında toplar. Ölçüden montaja kadar tüm süreci kendi atölyemizde yürütürüz.",

  /** Kanonik alan adı — metadata, sitemap ve JSON-LD burayı kullanır. */
  url: "https://www.ledlamp.com.tr",

  contact: {
    /** Ekranda görünen biçim */
    phoneDisplay: "+1 (347) 739-8729",
    /** tel: bağlantısı için ham biçim */
    phoneHref: "+13477398729",
    whatsappDisplay: "+1 (347) 739-8729",
    /** wa.me için ülke kodu dahil, işaretsiz */
    whatsappHref: "13477398729",
    /** Birincil e-posta — header, footer ve JSON-LD burayı kullanır. */
    email: "ledlampyardim@gmail.com",
    /** İkincil e-posta — iletişim sayfasında birlikte gösterilir. */
    emailAlt: "ledlampaydinlatma@gmail.com",
    address: {
      street: "151 Lyric Ln",
      /** Şehir — schema.org addressLocality */
      locality: "Santa Barbara",
      /** Eyalet/bölge kodu — schema.org addressRegion */
      region: "CA",
      postalCode: "93110",
      country: "US",
    },
    mapEmbedUrl:
      "https://www.google.com/maps?q=151+Lyric+Ln,+Santa+Barbara,+CA+93110&output=embed",
  },

  /**
   * Çalışma saatleri — 7/24 hizmet veriliyor.
   * `opens`/`closes` yalnızca JSON-LD içindir; ekranda `label` gösterilir.
   */
  hours: {
    label: "7/24 açık",
    detail: "Hafta sonu ve resmî tatiller dahil",
    opens: "00:00",
    closes: "23:59",
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
  },

  /**
   * Hizmet verilen bölgeler — footer, iletişim sayfası ve JSON-LD areaServed.
   * İl il listelemek yerine ülke düzeyinde belirtiliyor.
   */
  regions: [
    "Tüm Türkiye",
    "ABD — Santa Barbara, Kaliforniya",
  ],

  /** Rakamlarla firma — ana sayfa güven şeridi. Gerçek verilerle güncellenecek. */
  stats: [
    { value: "15+", label: "yıllık üretim deneyimi" },
    { value: "2.500+", label: "tamamlanan tabela projesi" },
    { value: "7/24", label: "arıza ve servis desteği" },
    { value: "2 yıl", label: "LED ve montaj garantisi" },
  ],
} as const;

export type Site = typeof site;

/** Ön tanımlı mesajla WhatsApp bağlantısı üretir. */
export function whatsappLink(message = "Merhaba, tabela çalışmanız hakkında bilgi almak istiyorum."): string {
  return `https://wa.me/${site.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}

/** Tek satırlık açık adres. */
export function formattedAddress(): string {
  const { street, locality, region, postalCode } = site.contact.address;
  return `${street}, ${locality}, ${region} ${postalCode}`;
}
