import type { MockupStyle } from "./accent";
import type { Accent } from "./services";

/**
 * Ana sayfadaki "Kutu Harf Çeşitleri" şeridi.
 *
 * Her kart, aynı harfin iki farklı halini yan yana gösterir; ziyaretçi
 * ortadaki tutamağı sürükleyerek ikisi arasında geçiş yapar. Tabelacılıkta
 * en ikna edici karşılaştırma gündüz/gece görünümü olduğu için varsayılan
 * kurgu bu.
 *
 * !! GÖRSELLER TEMSİLÎ !!
 * Şu an her iki taraf da `components/SignMockup` ile CSS'ten üretiliyor.
 * Gerçek proje fotoğrafları geldiğinde her kayda `solGorsel` / `sagGorsel`
 * alanları eklenip `components/home/LetterTypeCard.tsx` içindeki SignMockup
 * `<Image />` ile değiştirilecek — kart ve kaydırma mekanizması aynı kalır.
 */

export interface HarfCesidi {
  /** İlgili hizmet sayfasının slug'ı — kart oraya bağlanır. */
  slug: string;
  baslik: string;
  /** Karşılaştırmanın ne gösterdiğini anlatan alt satır. */
  altBaslik: string;
  /** Önizlemede kullanılan harf ya da kısa kelime. */
  harf: string;
  accent: Accent;
  /** Tutamağın solunda kalan hal. */
  sol: { stil: MockupStyle; etiket: string };
  /** Tutamağın sağında kalan hal. */
  sag: { stil: MockupStyle; etiket: string };
}

export const harfCesitleri: HarfCesidi[] = [
  {
    slug: "pleksi-kutu-harf",
    baslik: "Pleksi Kutu Harf",
    altBaslik: "Gündüz ve gece görünümü",
    harf: "D",
    accent: "orange",
    sol: { stil: "flat", etiket: "Gündüz" },
    sag: { stil: "glow", etiket: "Gece" },
  },
  {
    slug: "led-kutu-harf",
    baslik: "LED Kutu Harf",
    altBaslik: "Önden ışık ve halo karşılaştırması",
    harf: "D",
    accent: "green",
    sol: { stil: "glow", etiket: "Önden ışık" },
    sag: { stil: "halo", etiket: "Halo" },
  },
  {
    slug: "paslanmaz-krom-harf",
    baslik: "Paslanmaz Krom Harf",
    altBaslik: "Işıksız krom ve halo aydınlatma",
    harf: "D",
    accent: "yellow",
    sol: { stil: "metal", etiket: "Işıksız" },
    sag: { stil: "halo", etiket: "Halo" },
  },
  {
    slug: "aluminyum-kutu-harf",
    baslik: "Alüminyum Kutu Harf",
    altBaslik: "Gündüz ve gece görünümü",
    harf: "D",
    accent: "lime",
    sol: { stil: "flat", etiket: "Gündüz" },
    sag: { stil: "glow", etiket: "Gece" },
  },
  {
    slug: "pleksi-logo",
    baslik: "Pleksi Logo",
    altBaslik: "Işıksız ve ışıklı uygulama",
    harf: "D",
    accent: "red",
    sol: { stil: "flat", etiket: "Işıksız" },
    sag: { stil: "glow", etiket: "Işıklı" },
  },
  {
    slug: "vakum-pleksi",
    baslik: "Vakum Pleksi",
    altBaslik: "Gündüz ve gece görünümü",
    harf: "D",
    accent: "teal",
    sol: { stil: "flat", etiket: "Gündüz" },
    sag: { stil: "glow", etiket: "Gece" },
  },
];
