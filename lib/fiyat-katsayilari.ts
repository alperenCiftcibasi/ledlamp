/**
 * ============================================================================
 *  !!  TEMSİLÎ DEĞERLER  —  GERÇEK FİYATLAR DEĞİLDİR  !!
 * ============================================================================
 *
 * Bu dosyadaki bütün rakamlar yer tutucudur ve hiçbir maliyet analizine
 * dayanmaz. Hesaplayıcı bu haliyle CANLIDA FİYAT GÖSTERMEZ — aşağıdaki
 * `FIYAT_YAYINDA` bayrağı `false` olduğu sürece arayüzde rakam yerine
 * "fiyat aralığı çok yakında" yazar.
 *
 * ----------------------------------------------------------------------------
 *  NASIL YAYINA ALINIR
 * ----------------------------------------------------------------------------
 *  1. Aşağıdaki katsayıları kendi maliyetlerinizle değiştirin.
 *     Her sabitin BİRİMİ yanındaki yorumda yazılıdır — karıştırmayın.
 *  2. Dosyanın sonundaki "ÖRNEK HESAP" yorumunu kendi rakamlarınızla
 *     yeniden hesaplayıp tutarlı olduğunu doğrulayın. 1000 kat yanlış bir
 *     giriş (ör. ₺/m² yerine ₺/cm²) orada hemen göze çarpar.
 *  3. `FIYAT_YAYINDA` değerini `true` yapın.
 *
 *  Fiyatla ilgili başka hiçbir dosyada rakam yoktur. Yalnızca burası.
 * ============================================================================
 */

/**
 * Hesaplayıcı gerçek fiyat gösteriyor mu?
 *
 * `false` iken widget tam çalışır (kontroller, canlı önizleme, teklif butonu)
 * ama fiyat paneli rakam yerine bilgilendirme metni gösterir.
 *
 * Bilinçli olarak ortam değişkeni DEĞİL: env, kod incelemesinde görünmez ve
 * "fiyatlar gerçek" ile "gerçek rakamlar girildi" durumlarının ayrışmasına
 * izin verir. Burada bayrağı açmak, rakamları yazmakla aynı düzenlemedir.
 */
export const FIYAT_YAYINDA = false;

/** Para birimi sembolü. Tutarlar `tr-TR` biçiminde yazılır. */
export const PARA_BIRIMI = "₺";

/** Katsayıların son güncellenme tarihi — geliştirme uyarısında gösterilir. */
export const KATSAYI_GUNCELLEME = "2026-08-15";

// ---------------------------------------------------------------------------
// Harf başına maliyet bileşenleri
// ---------------------------------------------------------------------------

/**
 * Harf başına sabit maliyet: kesim kurulumu, kablolama, montaj aparatı,
 * paketleme. Harf yüksekliğinden bağımsızdır.
 * BİRİM: ₺ / harf
 */
export const TABAN_HARF = 850;

/**
 * Harf ön yüzeyinin metrekare maliyeti (pleksi levha + kesim işçiliği).
 * BİRİM: ₺ / m²
 */
export const ALAN_M2_FIYATI = 4200;

/**
 * Harf yanağının (gövde kenarı) metre maliyeti: büküm, kaynak, LED şeridi.
 * BİRİM: ₺ / metre
 */
export const CEVRE_M_FIYATI = 380;

// ---------------------------------------------------------------------------
// Geometri katsayıları — harf yüksekliğinden alan ve çevre türetmek için
// ---------------------------------------------------------------------------

/**
 * Ortalama büyük harf genişliği ÷ yüksekliği.
 * Latin alfabesinde tipik değer 0,55–0,70 arasıdır.
 * BİRİM: oran (birimsiz)
 */
export const EN_ORANI = 0.62;

/**
 * Harf konturunun (çevre uzunluğu) yüksekliğe oranı.
 * "O" gibi kapalı harflerde yüksek, "I" gibi harflerde düşüktür; ortalama.
 * BİRİM: oran (birimsiz)
 */
export const CEVRE_CARPANI = 3.2;

// ---------------------------------------------------------------------------
// Çarpanlar
// ---------------------------------------------------------------------------

/**
 * Malzeme farkı. Pleksi 1,00 kabul edilip diğerleri ona göre oranlanır.
 * BİRİM: çarpan
 */
export const MALZEME_CARPANI = {
  pleksi: 1.0,
  aluminyum: 1.35,
  paslanmaz: 1.85,
} as const;

/**
 * Aydınlatma kurgusu. Işıksız 1,00 kabul edilir.
 * Halo (arkadan aydınlatma) daha fazla işçilik ve distans gerektirir.
 * BİRİM: çarpan
 */
export const AYDINLATMA_CARPANI = {
  isiksiz: 1.0,
  onden: 1.28,
  halo: 1.42,
} as const;

/**
 * Adet kademeleri. Aynı işten birden fazla takım üretildiğinde kalıp ve
 * kurulum maliyeti paylaşılır. `enAz` adedine ulaşınca `carpan` uygulanır.
 * Liste artan sırada olmalıdır.
 * BİRİM: çarpan
 */
export const ADET_INDIRIMI = [
  { enAz: 1, carpan: 1.0 },
  { enAz: 2, carpan: 0.94 },
  { enAz: 4, carpan: 0.88 },
  { enAz: 8, carpan: 0.82 },
] as const;

/**
 * Montaj koşulları.
 *  - taban     : sabit çıkış/keşif bedeli               (₺)
 *  - metreBasi : tabela genişliği başına montaj bedeli  (₺ / metre)
 *  - sapma     : fiyat aralığının ± payı                (oran)
 *
 * `sapma` neden burada: hesaplayıcının bilemediği en büyük belirsizlik
 * montaj koşullarıdır (cephe yüksekliği, erişim ekipmanı, kablo mesafesi,
 * ruhsat, nakliye). Yüksek cephede belirsizlik daha büyük olduğu için pay
 * da geniştir.
 */
export const MONTAJ = {
  zemin: { taban: 2500, metreBasi: 900, sapma: 0.18 },
  yuksek: { taban: 6500, metreBasi: 1600, sapma: 0.25 },
} as const;

// ---------------------------------------------------------------------------
// Sınırlar
// ---------------------------------------------------------------------------

/**
 * Asgari proje bedeli. Tek harflik küçük bir işin altına düşemeyeceği taban;
 * keşif, üretim kurulumu ve montaj çıkışı bu tutarın altında karşılanamaz.
 * BİRİM: ₺
 */
export const ASGARI_PROJE_BEDELI = 9500;

/**
 * Aralık uçlarının yuvarlanacağı adım. Alt sınır aşağı, üst sınır yukarı
 * yuvarlanır — böylece aralık sahte bir kesinlik hissi vermez.
 * BİRİM: ₺
 */
export const YUVARLAMA = 500;

/* ============================================================================
 * ÖRNEK HESAP  —  katsayıları değiştirdiğinizde bunu yeniden doğrulayın
 * ----------------------------------------------------------------------------
 * Konfigürasyon: 6 harf · 40 cm · pleksi · önden ışıklı · zemin kat · 1 takım
 *
 *   alan   = (40² × 0,62) / 10.000            = 0,0992 m²
 *   çevre  = (40 × 3,2) / 100                 = 1,28 m
 *   harf   = 850 + 4200×0,0992 + 380×1,28     = 850 + 416,6 + 486,4  = 1.753 ₺
 *   gövde  = 6 × 1.753 × 1,00 × 1,28          = 13.463 ₺
 *   takım  = 13.463 × 1,00 × 1                = 13.463 ₺
 *   genişlik = 6 × 40 × 0,62 / 100            = 1,49 m
 *   montaj = 2.500 + 900 × 1,49 × 1           = 3.840 ₺
 *   ara    = 13.463 + 3.840                   = 17.303 ₺
 *
 *   alt    = aşağı500(17.303 × 0,82)  = aşağı500(14.188) = 14.000 ₺
 *   üst    = yukarı500(17.303 × 1,18) = yukarı500(20.418) = 20.500 ₺
 *
 *   Sonuç: "14.000 – 20.500 ₺"
 *
 * Bu büyüklük sizin gerçek fiyatlarınıza benzemiyorsa katsayılar yanlıştır.
 * ==========================================================================*/
