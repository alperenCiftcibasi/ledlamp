import "server-only";

import { sunucuEnv } from "../env";
import { servisIstemcisi } from "./servis";

/**
 * Teklif eklerinin Supabase Storage işlemleri.
 *
 * Bucket private'tır: hiçbir dosyaya doğrudan URL ile erişilemez. Yükleme de
 * indirme de kısa ömürlü imzalı URL'lerle yapılır.
 */

/** Bir talebin dosyalarının durduğu klasör. */
export function taslakKlasoru(taslakId: string): string {
  return `talepler/${taslakId}`;
}

/**
 * Dosya adını Storage anahtarında güvenli hale getirir.
 * Türkçe karakterler karşılıklarına çevrilir, geri kalan her şey tireye iner.
 */
export function guvenliDosyaAdi(ad: string): string {
  const harita: Record<string, string> = {
    ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
    ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
  };

  const temiz = ad
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (harf) => harita[harf] ?? harf)
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  // Tamamen elenirse (ör. adı sadece emoji olan dosya) yedek ad ver.
  return (temiz || "dosya").slice(0, 100);
}

/**
 * Her dosya için imzalı yükleme URL'i üretir.
 * İstemci bu URL'e doğrudan PUT atar — byte'lar Vercel'e hiç uğramaz,
 * böylece 4.5 MB istek gövdesi sınırı devreye girmez.
 */
export async function imzaliYuklemeUrlleri(
  taslakId: string,
  dosyalar: { ad: string }[],
): Promise<{ yol: string; signedUrl: string; token: string }[]> {
  const depo = servisIstemcisi().storage.from(sunucuEnv().SUPABASE_BUCKET);
  const klasor = taslakKlasoru(taslakId);

  return Promise.all(
    dosyalar.map(async (dosya, sira) => {
      const yol = `${klasor}/${sira}-${guvenliDosyaAdi(dosya.ad)}`;
      const { data, error } = await depo.createSignedUploadUrl(yol);

      if (error || !data) {
        throw new Error(`İmzalı yükleme adresi üretilemedi: ${error?.message ?? "bilinmeyen hata"}`);
      }

      return { yol, signedUrl: data.signedUrl, token: data.token };
    }),
  );
}

/**
 * Bir taslak klasöründe fiilen duran dosyaları listeler.
 * İstemcinin beyan ettiği dosya listesini doğrulamak için kullanılır —
 * beyan uydurulabilir, Storage yalan söyleyemez.
 */
export async function klasordekiDosyalar(
  taslakId: string,
): Promise<{ ad: string; boyut: number }[]> {
  const { data, error } = await servisIstemcisi()
    .storage.from(sunucuEnv().SUPABASE_BUCKET)
    .list(taslakKlasoru(taslakId), { limit: 100 });

  if (error) {
    throw new Error(`Yüklenen dosyalar listelenemedi: ${error.message}`);
  }

  return (data ?? []).map((girdi) => ({
    ad: girdi.name,
    // metadata.size bazı sürümlerde eksik gelebiliyor; 0 ile karşılaştırma yapılmaz.
    boyut: Number(girdi.metadata?.size ?? 0),
  }));
}

/**
 * Admin için kısa ömürlü indirme adresi.
 * 60 saniye bilinçli: adres log'a veya tarayıcı geçmişine düşse bile hızla ölür.
 */
export async function imzaliIndirmeUrl(yol: string, saniye = 60): Promise<string> {
  const { data, error } = await servisIstemcisi()
    .storage.from(sunucuEnv().SUPABASE_BUCKET)
    .createSignedUrl(yol, saniye);

  if (error || !data) {
    throw new Error(`İndirme adresi üretilemedi: ${error?.message ?? "bilinmeyen hata"}`);
  }

  return data.signedUrl;
}
