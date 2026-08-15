/**
 * Veritabanı satır tipleri — supabase/migrations/0001_teklif.sql ile elle
 * eşlenir. Şema değişirse burası da güncellenmeli.
 *
 * Bu dosya saf tip tanımı içerir (çalışma zamanı kodu yok), bu yüzden
 * `server-only` işareti taşımaz — admin bileşenleri de tipleri import edebilir.
 */

/** teklif_talepleri.durum enum'u. Türkçe etiketler lib/teklif-durum.ts'te. */
export type TeklifDurumu = "yeni" | "gorusuldu" | "teklif_verildi" | "kapandi";

export interface TeklifTalebi {
  id: string;
  ref_kod: string;

  ad: string;
  firma: string | null;
  telefon: string;
  eposta: string | null;
  sehir: string | null;
  hizmet: string;
  olculer: string | null;
  mesaj: string;
  onay: boolean;
  onay_tarihi: string;

  durum: TeklifDurumu;
  admin_notu: string | null;
  eposta_gonderildi: boolean;

  taslak_id: string;

  ip_hash: string | null;
  user_agent: string | null;
  referrer: string | null;

  created_at: string;
  updated_at: string;
}

export interface TeklifDosyasi {
  id: string;
  talep_id: string;
  storage_yolu: string;
  dosya_adi: string;
  boyut: number;
  mime: string;
  created_at: string;
}

export interface AdminKullanici {
  user_id: string;
  eposta: string;
  ad: string | null;
  created_at: string;
}

/** teklif_hiz_kontrol() RPC'sinin döndüğü satır. */
export interface HizSayaci {
  son_saat: number;
  son_gun: number;
}

/** Yeni talep eklerken kullanılan alanlar (varsayılanı olanlar hariç). */
export type YeniTeklifTalebi = Pick<
  TeklifTalebi,
  | "ad"
  | "firma"
  | "telefon"
  | "eposta"
  | "sehir"
  | "hizmet"
  | "olculer"
  | "mesaj"
  | "onay"
  | "taslak_id"
  | "ip_hash"
  | "user_agent"
  | "referrer"
>;
