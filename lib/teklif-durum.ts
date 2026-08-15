import type { TeklifDurumu } from "./supabase/tipler";

/**
 * Talep durumlarının Türkçe karşılıkları ve rozet stilleri.
 *
 * Veritabanı enum'u diakritiksiz tutuluyor (SQL içinde güvenli olsun diye);
 * kullanıcıya görünen metin burada üretiliyor. Saf veri — istemci
 * bileşenlerinden de import edilebilir.
 */

export const teklifDurumlari = [
  "yeni",
  "gorusuldu",
  "teklif_verildi",
  "kapandi",
] as const satisfies readonly TeklifDurumu[];

export const durumEtiketi: Record<TeklifDurumu, string> = {
  yeni: "Yeni",
  gorusuldu: "Görüşüldü",
  teklif_verildi: "Teklif verildi",
  kapandi: "Kapandı",
};

/** Rozet renkleri — proje paletindeki brand/ink tonları + durum renkleri. */
export const durumRozetSinifi: Record<TeklifDurumu, string> = {
  yeni: "bg-brand-50 text-brand-700 ring-brand-200",
  gorusuldu: "bg-amber-50 text-amber-700 ring-amber-200",
  teklif_verildi: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  kapandi: "bg-ink-100 text-ink-600 ring-ink-200",
};

/** Gelen değerin geçerli bir durum olup olmadığını daraltarak kontrol eder. */
export function gecerliDurum(deger: unknown): deger is TeklifDurumu {
  return (
    typeof deger === "string" && (teklifDurumlari as readonly string[]).includes(deger)
  );
}
