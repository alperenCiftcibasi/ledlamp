/**
 * Referans işler.
 *
 * !! PLACEHOLDER !!  Gerçek proje fotoğrafları gelene kadar her kayıt,
 * <SignMockup /> bileşeniyle marka renklerinden üretilen temsili bir görselle
 * gösterilir. Fotoğraflar hazır olduğunda kayda `image` alanı eklenip
 * components/gallery bileşeninde <Image /> ile değiştirilmesi yeterlidir.
 */

import type { MockupStyle } from "./accent";
import type { Accent } from "./services";

export type GalleryCategory = "kutu-harf" | "krom-harf" | "pleksi" | "totem" | "kesim";

export interface GalleryItem {
  id: string;
  /** Mockup üzerinde görünen marka adı (temsili). */
  title: string;
  sector: string;
  category: GalleryCategory;
  city: string;
  /** Kullanılan malzeme ve teknikler — kart altında rozet olarak listelenir. */
  materials: string[];
  /** İlgili hizmet sayfasının slug'ı. */
  service: string;
  accent: Accent;
  /** Mockup görselinin karakteri. */
  style: MockupStyle;
  /** Gerçek fotoğraf eklendiğinde doldurulur: public/images/isler/... */
  image?: string;
}

export const galleryCategories: { value: GalleryCategory | "tumu"; label: string }[] = [
  { value: "tumu", label: "Tüm İşler" },
  { value: "kutu-harf", label: "Kutu Harf" },
  { value: "krom-harf", label: "Krom Harf" },
  { value: "pleksi", label: "Pleksi Uygulama" },
  { value: "totem", label: "Totem ve Pano" },
  { value: "kesim", label: "Kesim ve İmalat" },
];

/**
 * Referans işler.
 *
 * Temsilî kayıtlar kaldırıldı; gerçek proje fotoğrafları hazırlanınca
 * buraya `GalleryItem` şeklinde eklenecek. Dizi boşken galeri sayfası,
 * ana sayfadaki "İşlerimiz" bölümü ve hizmet sayfalarındaki örnekler
 * kendiliğinden gizlenir — hiçbir bileşende değişiklik gerekmez.
 */
export const galleryItems: GalleryItem[] = [];

export function itemsByCategory(category: GalleryCategory | "tumu"): GalleryItem[] {
  return category === "tumu"
    ? galleryItems
    : galleryItems.filter((item) => item.category === category);
}
