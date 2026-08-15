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

export const galleryItems: GalleryItem[] = [
  {
    id: "kahve-duragi",
    title: "Kahve Durağı",
    sector: "Kafe",
    category: "kutu-harf",
    city: "İstanbul / Kadıköy",
    materials: ["Pleksi kutu harf", "Opal ön yüz", "24 V LED"],
    service: "pleksi-kutu-harf",
    accent: "orange",
    style: "glow",
  },
  {
    id: "atlas-holding",
    title: "ATLAS",
    sector: "Plaza",
    category: "krom-harf",
    city: "İstanbul / Levent",
    materials: ["304 paslanmaz", "Satine yüzey", "Halo ışık"],
    service: "paslanmaz-krom-harf",
    accent: "blue",
    style: "halo",
  },
  {
    id: "vera-mucevherat",
    title: "VERA",
    sector: "Kuyumcu",
    category: "krom-harf",
    city: "İstanbul / Nişantaşı",
    materials: ["Titanyum altın", "Lazer kaynak", "Ters ışık"],
    service: "paslanmaz-krom-harf",
    accent: "yellow",
    style: "metal",
  },
  {
    id: "form-mimarlik",
    title: "FORM",
    sector: "Mimarlık ofisi",
    category: "pleksi",
    city: "İstanbul / Şişli",
    materials: ["10 mm dökme pleksi", "Distans montaj"],
    service: "pleksi-logo",
    accent: "red",
    style: "flat",
  },
  {
    id: "meydan-market",
    title: "MEYDAN",
    sector: "Market",
    category: "kutu-harf",
    city: "Kocaeli / İzmit",
    materials: ["Alüminyum gövde", "RAL 3020", "Önden ışık"],
    service: "aluminyum-kutu-harf",
    accent: "red",
    style: "glow",
  },
  {
    id: "nova-eczane",
    title: "NOVA",
    sector: "Eczane",
    category: "totem",
    city: "Bursa / Nilüfer",
    materials: ["Vakum pleksi", "Çift yönlü", "Kabartma yüzey"],
    service: "vakum-pleksi",
    accent: "green",
    style: "glow",
  },
  {
    id: "loft-otel",
    title: "LOFT",
    sector: "Butik otel",
    category: "krom-harf",
    city: "İzmir / Alsancak",
    materials: ["316 paslanmaz", "Ayna yüzey", "Halo ışık"],
    service: "paslanmaz-krom-harf",
    accent: "teal",
    style: "halo",
  },
  {
    id: "tekno-lojistik",
    title: "TEKNO",
    sector: "Lojistik",
    category: "kutu-harf",
    city: "Tekirdağ / Çerkezköy",
    materials: ["Alüminyum kutu harf", "180 cm", "Taşıyıcı profil"],
    service: "aluminyum-kutu-harf",
    accent: "blue",
    style: "glow",
  },
  {
    id: "derya-klinik",
    title: "DERYA",
    sector: "Klinik",
    category: "pleksi",
    city: "Ankara / Çankaya",
    materials: ["Pleksi logo", "Resepsiyon duvarı", "Arkadan ışık"],
    service: "pleksi-logo",
    accent: "teal",
    style: "halo",
  },
  {
    id: "start-akaryakit",
    title: "START",
    sector: "Akaryakıt",
    category: "totem",
    city: "Kocaeli / Gebze",
    materials: ["Totem pano", "Vakum pleksi", "Yüksek parlaklık"],
    service: "vakum-pleksi",
    accent: "lime",
    style: "glow",
  },
  {
    id: "aks-metal",
    title: "AKS METAL",
    sector: "Sanayi",
    category: "kesim",
    city: "İstanbul / İkitelli",
    materials: ["Fiber lazer kesim", "Fason üretim", "3 mm paslanmaz"],
    service: "fiber-lazer-kesim",
    accent: "blue",
    style: "metal",
  },
  {
    id: "mono-magaza",
    title: "MONO",
    sector: "Perakende",
    category: "kesim",
    city: "İstanbul / Bağcılar",
    materials: ["CNC kesim", "Kompozit panel", "V kanal"],
    service: "cnc-kesim",
    accent: "orange",
    style: "flat",
  },
];

export function itemsByCategory(category: GalleryCategory | "tumu"): GalleryItem[] {
  return category === "tumu"
    ? galleryItems
    : galleryItems.filter((item) => item.category === category);
}
