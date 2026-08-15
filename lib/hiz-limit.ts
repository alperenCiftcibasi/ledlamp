import "server-only";

import { servisIstemcisi } from "./supabase/servis";
import type { HizSayaci } from "./supabase/tipler";

/**
 * IP hash'ine dayalı hız sınırlama.
 *
 * Serverless'ta bellek içi sayaç tutulamaz — her istek ayrı bir çalıştırma,
 * global değişkenler paylaşılmaz. Bu yüzden sayım Postgres'te yapılıyor
 * (tek indeksli sorgu, ~1 ms).
 *
 * HATA DURUMUNDA AÇIK KALIR (fail-open): sayaç sorgusu patlarsa talep
 * geçirilir. Gerçek bir müşteriyi veritabanı hıçkırığı yüzünden kaybetmek,
 * birkaç spam kaydından daha pahalı.
 */

/** Aynı IP'den saatte / günde kabul edilecek teklif sayısı. */
export const TEKLIF_SAATLIK = 3;
export const TEKLIF_GUNLUK = 10;

/** Aynı IP'ye saatte verilecek yükleme izni ve toplam dosya sayısı. */
export const YUKLEME_SAATLIK_IZIN = 6;
export const YUKLEME_SAATLIK_DOSYA = 20;

export const HIZ_MESAJI =
  "Kısa sürede çok fazla talep gönderildi. Lütfen bir süre sonra tekrar deneyin " +
  "veya bize telefonla ulaşın.";

/** Teklif gönderimi sınırı aşıldı mı? */
export async function teklifHizAsildi(ipHash: string): Promise<boolean> {
  try {
    const { data, error } = await servisIstemcisi()
      .rpc("teklif_hiz_kontrol", { p_ip_hash: ipHash })
      .single<HizSayaci>();

    if (error || !data) {
      console.error("[hiz-limit] teklif sayacı okunamadı", error);
      return false;
    }

    return data.son_saat >= TEKLIF_SAATLIK || data.son_gun >= TEKLIF_GUNLUK;
  } catch (hata) {
    console.error("[hiz-limit] teklif sayacı hatası", hata);
    return false;
  }
}

/** Yükleme izni sınırı aşıldı mı? */
export async function yuklemeHizAsildi(ipHash: string, istenenDosya: number): Promise<boolean> {
  try {
    const { data, error } = await servisIstemcisi()
      .rpc("teklif_yukleme_hiz_kontrol", { p_ip_hash: ipHash })
      .single<{ izin_sayisi: number; dosya_sayisi: number }>();

    if (error || !data) {
      console.error("[hiz-limit] yükleme sayacı okunamadı", error);
      return false;
    }

    return (
      data.izin_sayisi >= YUKLEME_SAATLIK_IZIN ||
      data.dosya_sayisi + istenenDosya > YUKLEME_SAATLIK_DOSYA
    );
  } catch (hata) {
    console.error("[hiz-limit] yükleme sayacı hatası", hata);
    return false;
  }
}

/** Verilen yükleme iznini kaydeder (sayacın beslendiği yer). */
export async function yuklemeIzniKaydet(ipHash: string, dosyaSayisi: number): Promise<void> {
  const { error } = await servisIstemcisi()
    .from("teklif_yukleme_izinleri")
    .insert({ ip_hash: ipHash, dosya_sayisi: dosyaSayisi });

  if (error) {
    // Kaydedilemezse sayaç eksik kalır ama yükleme çalışmaya devam etsin.
    console.error("[hiz-limit] yükleme izni kaydedilemedi", error);
  }
}
