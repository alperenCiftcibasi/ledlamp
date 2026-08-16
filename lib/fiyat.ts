import { z } from "zod";

import type { MockupStyle } from "./accent";
import type { Accent } from "./services";
import {
  ADET_INDIRIMI,
  ALAN_M2_FIYATI,
  ASGARI_PROJE_BEDELI,
  AYDINLATMA_CARPANI,
  CEVRE_CARPANI,
  CEVRE_M_FIYATI,
  EN_ORANI,
  FIYAT_YAYINDA,
  MALZEME_CARPANI,
  MONTAJ,
  PARA_BIRIMI,
  TABAN_HARF,
  YUVARLAMA,
} from "./fiyat-katsayilari";

/**
 * Kutu harf fiyat hesabı — saf mantık, sıfır rakam.
 *
 * Bütün katsayılar `lib/fiyat-katsayilari.ts` içindedir; burada hiçbir sabit
 * fiyat bulunmaz.
 *
 * !! Bu dosya İSTEMCİ PAKETİNE giriyor (hesaplayıcı widget'ı üzerinden).
 *    `server-only`, `@supabase/*` veya `node:*` import etmeyin —
 *    derleme anında kırılır. Aynı kural lib/quote-schema.ts için de geçerli.
 */

// ---------------------------------------------------------------------------
// Tipler ve seçenekler
// ---------------------------------------------------------------------------

export type Malzeme = keyof typeof MALZEME_CARPANI;
export type Aydinlatma = keyof typeof AYDINLATMA_CARPANI;
export type MontajTuru = keyof typeof MONTAJ;

/** Seçilebilecek harf yükseklikleri (cm). */
export const YUKSEKLIKLER = [20, 30, 40, 50, 60, 80, 100] as const;
export type Yukseklik = (typeof YUKSEKLIKLER)[number];

export const EN_AZ_ADET = 1;
export const EN_COK_ADET = 20;
export const EN_COK_KARAKTER = 18;

/** Metin boşken önizlemede gösterilen yedek kelime. */
export const ORNEK_METIN = "MARKA";

export interface FiyatSecimi {
  metin: string;
  malzeme: Malzeme;
  yukseklik: Yukseklik;
  aydinlatma: Aydinlatma;
  montaj: MontajTuru;
  adet: number;
}

/** Fiyatı etkilemeyen görsel tercihler dahil, hesaplayıcının tam durumu. */
export interface HesaplayiciDurumu extends FiyatSecimi {
  renk: Accent;
}

export interface FiyatAraligi {
  alt: number;
  ust: number;
  /** Boşluklar hariç karakter sayısı. */
  karakterSayisi: number;
  /** Tabelanın toplam genişliği (metre). */
  genislikM: number;
}

/** Arayüzde gösterilen etiketler. */
export const malzemeEtiketi: Record<Malzeme, string> = {
  pleksi: "Pleksi",
  aluminyum: "Alüminyum",
  paslanmaz: "Paslanmaz",
};

export const aydinlatmaEtiketi: Record<Aydinlatma, string> = {
  isiksiz: "Işıksız",
  onden: "Önden ışıklı",
  halo: "Arkadan ışıklı (halo)",
};

export const montajEtiketi: Record<MontajTuru, string> = {
  zemin: "Zemin kat",
  yuksek: "Yüksek cephe",
};

/** Renk seçenekleri. Fiyatı etkilemez; önizleme ve teklif notu için. */
export const renkEtiketi: Record<Accent, string> = {
  red: "Kırmızı",
  orange: "Turuncu",
  yellow: "Sarı",
  lime: "Fıstık yeşili",
  green: "Yeşil",
  teal: "Turkuaz",
  blue: "Mavi",
};

export const RENKLER = [
  "red",
  "orange",
  "yellow",
  "lime",
  "green",
  "teal",
  "blue",
] as const satisfies readonly Accent[];

/**
 * Malzeme → hizmet slug'ı. Teklif formundaki hizmet seçimi bununla ön dolar.
 * Aydınlatma slug'ı değiştirmez: "LED Kutu Harf" ayrı bir hizmet başlığıdır,
 * bir konfigürasyon seçeneği değil.
 */
export const malzemeHizmeti: Record<Malzeme, string> = {
  pleksi: "pleksi-kutu-harf",
  aluminyum: "aluminyum-kutu-harf",
  paslanmaz: "paslanmaz-krom-harf",
};

// ---------------------------------------------------------------------------
// Yardımcılar
// ---------------------------------------------------------------------------

/**
 * Boşluk hariç karakter sayısı.
 *
 * `.length` DEĞİL: Türkçe karakterler ve emoji'de UTF-16 kod birimi sayısı
 * görünen karakter sayısından fazla olabilir. Yayılım operatörü kod
 * noktalarına göre böler.
 */
export function karakterSay(metin: string): number {
  return [...metin.trim()].filter((karakter) => karakter.trim() !== "").length;
}

/** Değeri verilen aralığa kenetler. */
function kenetle(deger: number, enAz: number, enCok: number): number {
  return Math.min(enCok, Math.max(enAz, deger));
}

/** Adet kademesine düşen çarpanı bulur. */
function adetCarpani(adet: number): number {
  let carpan: number = ADET_INDIRIMI[0].carpan;
  for (const kademe of ADET_INDIRIMI) {
    if (adet >= kademe.enAz) carpan = kademe.carpan;
  }
  return carpan;
}

/**
 * Okuma mesafesi kuralı: her 1 cm harf yüksekliği yaklaşık 3 m okunabilirlik
 * sağlar (bkz. lib/services.ts, paslanmaz krom harf sayfası).
 */
export function okumaMesafesi(yukseklik: number): number {
  return yukseklik * 3;
}

/**
 * Önizleme stilini belirler.
 *
 * Özel durum: fırçalanmış paslanmaz, ışıksız halde krom görünür — bu gerçek
 * bir üründür ve `paslanmaz-krom-harf` hizmeti de `metal` stilini taşır.
 */
export function onizlemeStili(malzeme: Malzeme, aydinlatma: Aydinlatma): MockupStyle {
  if (aydinlatma === "isiksiz") {
    return malzeme === "paslanmaz" ? "metal" : "flat";
  }
  return aydinlatma === "halo" ? "halo" : "glow";
}

// ---------------------------------------------------------------------------
// Hesap
// ---------------------------------------------------------------------------

/**
 * Fiyat aralığını hesaplar.
 *
 * Model üç terimlidir çünkü saf alan hesabı küçük harfleri ciddi biçimde
 * ucuza kaçırır: ön yüzey H² ile büyürken harf yanağı, LED adedi, büküm ve
 * kaynak işçiliği çevreyle yani H ile doğrusal büyür; `TABAN_HARF` de harf
 * başına sabit maliyeti taşır.
 */
export function hesaplaFiyatAraligi(secim: FiyatSecimi): FiyatAraligi | null {
  const karakterSayisi = karakterSay(secim.metin);
  if (karakterSayisi === 0) return null;

  const adet = kenetle(Math.round(secim.adet), EN_AZ_ADET, EN_COK_ADET);
  const H = secim.yukseklik;

  const alanM2 = (H * H * EN_ORANI) / 10_000;
  const cevreM = (H * CEVRE_CARPANI) / 100;

  const harfBedeli = TABAN_HARF + ALAN_M2_FIYATI * alanM2 + CEVRE_M_FIYATI * cevreM;

  const govde =
    karakterSayisi *
    harfBedeli *
    MALZEME_CARPANI[secim.malzeme] *
    AYDINLATMA_CARPANI[secim.aydinlatma];

  const takim = govde * adetCarpani(adet) * adet;

  const genislikM = (karakterSayisi * H * EN_ORANI) / 100;

  const montajAyari = MONTAJ[secim.montaj];
  const montaj = montajAyari.taban + montajAyari.metreBasi * genislikM * adet;

  const ara = takim + montaj;
  const sapma = montajAyari.sapma;

  const alt = Math.floor(Math.max(ara * (1 - sapma), ASGARI_PROJE_BEDELI) / YUVARLAMA) * YUVARLAMA;
  const ustHam = Math.ceil((ara * (1 + sapma)) / YUVARLAMA) * YUVARLAMA;
  // Taban devreye girip alt sınırı yukarı ittiyse üst sınır altında kalmasın.
  const ust = Math.max(ustHam, alt + YUVARLAMA);

  return { alt, ust, karakterSayisi, genislikM };
}

// ---------------------------------------------------------------------------
// Biçimlendirme
// ---------------------------------------------------------------------------

// Açık locale: sunucu ve tarayıcı aynı çıktıyı üretsin (hidrasyon uyuşmazlığı olmasın).
const sayiBicimleyici = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

export function paraBicimle(tutar: number): string {
  return `${sayiBicimleyici.format(tutar)} ${PARA_BIRIMI}`;
}

/** "14.000 – 20.500 ₺" */
export function aralikBicimle(aralik: FiyatAraligi): string {
  return `${sayiBicimleyici.format(aralik.alt)} – ${sayiBicimleyici.format(aralik.ust)} ${PARA_BIRIMI}`;
}

/** Ölçü alanına yazılacak tek satırlık özet (teklif şeması: en fazla 200 karakter). */
export function olcuOzeti(secim: FiyatSecimi, aralik: FiyatAraligi | null): string {
  const parcalar = [
    `${secim.yukseklik} cm harf yüksekliği`,
    aralik ? `${aralik.karakterSayisi} karakter` : null,
    aralik ? `yaklaşık ${aralik.genislikM.toFixed(2).replace(".", ",")} m genişlik` : null,
    `${secim.adet} takım`,
    `${montajEtiketi[secim.montaj].toLowerCase()} montaj`,
  ].filter((parca) => parca !== null);

  return parcalar.join(" · ").slice(0, 200);
}

/** Mesaj alanına yazılacak çok satırlı özet (teklif şeması: 10–2000 karakter). */
export function ozetMetni(durum: HesaplayiciDurumu, aralik: FiyatAraligi | null): string {
  const metin = durum.metin.trim() || ORNEK_METIN;

  const satirlar = [
    `Tabela metni: ${metin}`,
    `Malzeme: ${malzemeEtiketi[durum.malzeme]}`,
    `Harf yüksekliği: ${durum.yukseklik} cm (yaklaşık ${okumaMesafesi(durum.yukseklik)} m okuma mesafesi)`,
    `Aydınlatma: ${aydinlatmaEtiketi[durum.aydinlatma]}`,
    `Renk tercihi: ${renkEtiketi[durum.renk]} (kesin ton RAL/Pantone ile netleşecek)`,
    `Montaj: ${montajEtiketi[durum.montaj]}`,
    `Adet: ${durum.adet} takım`,
  ];

  // Fiyat aralığı yalnızca gerçek katsayılar yayındayken paylaşılır.
  if (FIYAT_YAYINDA && aralik) {
    satirlar.push(`Hesaplayıcının verdiği aralık: ${aralikBicimle(aralik)}`);
  }

  satirlar.push("", "Bu özet site üzerindeki fiyat hesaplayıcıdan geldi.");

  return satirlar.join("\n").slice(0, 2000);
}

// ---------------------------------------------------------------------------
// Hesaplayıcı → teklif formu devri
// ---------------------------------------------------------------------------

/**
 * URL parametrelerinin şeması.
 *
 * !! `fiyat` diye bir parametre BİLİNÇLİ OLARAK YOK !!
 * Aralık sunucuda aynı saf fonksiyonla yeniden hesaplanır. Aksi halde elle
 * düzenlenmiş bir bağlantı, işletme sahibinin gelen kutusuna uydurma bir
 * fiyat sokabilirdi.
 */
export const hesaplayiciParamSemasi = z.object({
  metin: z.string().trim().max(EN_COK_KARAKTER).catch(""),
  malzeme: z.enum(["pleksi", "aluminyum", "paslanmaz"]).catch("pleksi"),
  yukseklik: z.coerce.number().pipe(z.literal(YUKSEKLIKLER)).catch(40),
  aydinlatma: z.enum(["isiksiz", "onden", "halo"]).catch("onden"),
  renk: z.enum(RENKLER).catch("blue"),
  montaj: z.enum(["zemin", "yuksek"]).catch("zemin"),
  adet: z.coerce.number().int().min(EN_AZ_ADET).max(EN_COK_ADET).catch(EN_AZ_ADET),
});

/** searchParams değerleri string | string[] | undefined gelebilir. */
type HamParam = Record<string, string | string[] | undefined>;

function tekDeger(deger: string | string[] | undefined): string | undefined {
  return Array.isArray(deger) ? deger[0] : deger;
}

/**
 * URL parametrelerini hesaplayıcı durumuna çözer.
 *
 * Hiçbir zaman hata fırlatmaz: her alan `.catch()` ile varsayılana düşer,
 * yani bozuk veya kötü niyetli bir bağlantı sayfayı çökertemez. Hesaplayıcıdan
 * gelmediyse (anahtar parametreler yoksa) `null` döner ki form boş açılsın.
 */
export function paramlariCoz(params: HamParam): HesaplayiciDurumu | null {
  // Bu iki parametre yoksa bağlantı hesaplayıcıdan gelmemiştir.
  if (!tekDeger(params.metin) || !tekDeger(params.malzeme)) return null;

  const cozum = hesaplayiciParamSemasi.safeParse({
    metin: tekDeger(params.metin),
    malzeme: tekDeger(params.malzeme),
    yukseklik: tekDeger(params.yukseklik),
    aydinlatma: tekDeger(params.aydinlatma),
    renk: tekDeger(params.renk),
    montaj: tekDeger(params.montaj),
    adet: tekDeger(params.adet),
  });

  if (!cozum.success) return null;

  const veri = cozum.data;
  if (karakterSay(veri.metin) === 0) return null;

  return {
    metin: veri.metin,
    malzeme: veri.malzeme,
    yukseklik: veri.yukseklik,
    aydinlatma: veri.aydinlatma,
    renk: veri.renk,
    montaj: veri.montaj,
    adet: veri.adet,
  };
}

/**
 * Hesaplayıcı durumundan teklif sayfası bağlantısı üretir.
 *
 * Hizmet slug'ı bilinçli olarak URL'e konmuyor: `malzeme`'den türetiliyor
 * (bkz. `malzemeHizmeti`). Türetilebilen bir veriyi ayrıca taşımak, sonradan
 * onu yetkili sanan birini yanıltır.
 */
export function teklifBaglantisi(durum: HesaplayiciDurumu): string {
  const params = new URLSearchParams({
    metin: durum.metin.trim().slice(0, EN_COK_KARAKTER),
    malzeme: durum.malzeme,
    yukseklik: String(durum.yukseklik),
    aydinlatma: durum.aydinlatma,
    renk: durum.renk,
    montaj: durum.montaj,
    adet: String(durum.adet),
  });

  return `/teklif-al?${params.toString()}#teklif-formu`;
}

/** Teklif formunun ön dolacak alanları. */
export interface TeklifOnDolgusu {
  service: string;
  dimensions: string;
  message: string;
}

/**
 * Hesaplayıcı durumunu teklif formu alanlarına çevirir.
 *
 * Yeni veritabanı kolonu gerekmiyor: `dimensions` ve `message` alanları
 * zaten `olculer` ve `mesaj` olarak Supabase'e, bildirim e-postasına ve
 * admin paneline akıyor.
 */
export function teklifOnDoldur(durum: HesaplayiciDurumu): TeklifOnDolgusu {
  const aralik = hesaplaFiyatAraligi(durum);

  return {
    service: malzemeHizmeti[durum.malzeme],
    dimensions: olcuOzeti(durum, aralik),
    message: ozetMetni(durum, aralik),
  };
}
